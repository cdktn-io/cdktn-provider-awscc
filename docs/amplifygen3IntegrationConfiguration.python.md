# `amplifygen3IntegrationConfiguration` Submodule <a name="`amplifygen3IntegrationConfiguration` Submodule" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### Amplifygen3IntegrationConfiguration <a name="Amplifygen3IntegrationConfiguration" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration | awscc_amplifygen3_integration_configuration}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_integration_configuration

amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  integration_name: str,
  integration_type_id: str,
  environment_variables: IResolvable | typing.List[Amplifygen3IntegrationConfigurationEnvironmentVariables] = None,
  resource_configuration: Amplifygen3IntegrationConfigurationResourceConfiguration = None,
  tags: IResolvable | typing.List[Amplifygen3IntegrationConfigurationTags] = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.integrationName">integration_name</a></code> | <code>str</code> | The name of the integration configuration. The name must be unique within the account and Region. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.integrationTypeId">integration_type_id</a></code> | <code>str</code> | The integration type, from the catalog that ListIntegrationTypes returns: aws:s3:bucket, aws:dsql:cluster, aws:bedrock:model or custom. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.environmentVariables">environment_variables</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>]</code> | The environment variables the integration provides to connected apps. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.resourceConfiguration">resource_configuration</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a></code> | The resource the integration targets. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.tags">tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>]</code> | The tags to apply to the integration configuration. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `integration_name`<sup>Required</sup> <a name="integration_name" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.integrationName"></a>

- *Type:* str

The name of the integration configuration. The name must be unique within the account and Region.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#integration_name | Amplifygen3IntegrationConfiguration#integration_name}

---

##### `integration_type_id`<sup>Required</sup> <a name="integration_type_id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.integrationTypeId"></a>

- *Type:* str

The integration type, from the catalog that ListIntegrationTypes returns: aws:s3:bucket, aws:dsql:cluster, aws:bedrock:model or custom.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#integration_type_id | Amplifygen3IntegrationConfiguration#integration_type_id}

---

##### `environment_variables`<sup>Optional</sup> <a name="environment_variables" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.environmentVariables"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>]

The environment variables the integration provides to connected apps.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#environment_variables | Amplifygen3IntegrationConfiguration#environment_variables}

---

##### `resource_configuration`<sup>Optional</sup> <a name="resource_configuration" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.resourceConfiguration"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a>

The resource the integration targets.

The Amazon S3, Aurora DSQL and custom targets cannot be changed after creation; the Amazon Bedrock target can.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#resource_configuration | Amplifygen3IntegrationConfiguration#resource_configuration}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.tags"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>]

The tags to apply to the integration configuration.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#tags | Amplifygen3IntegrationConfiguration#tags}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putEnvironmentVariables">put_environment_variables</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putResourceConfiguration">put_resource_configuration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putTags">put_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetEnvironmentVariables">reset_environment_variables</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetResourceConfiguration">reset_resource_configuration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetTags">reset_tags</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_environment_variables` <a name="put_environment_variables" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putEnvironmentVariables"></a>

```python
def put_environment_variables(
  value: IResolvable | typing.List[Amplifygen3IntegrationConfigurationEnvironmentVariables]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putEnvironmentVariables.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>]

---

##### `put_resource_configuration` <a name="put_resource_configuration" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putResourceConfiguration"></a>

```python
def put_resource_configuration(
  bedrock: Amplifygen3IntegrationConfigurationResourceConfigurationBedrock = None,
  custom: Amplifygen3IntegrationConfigurationResourceConfigurationCustom = None,
  dsql: Amplifygen3IntegrationConfigurationResourceConfigurationDsql = None,
  s3: Amplifygen3IntegrationConfigurationResourceConfigurationS3 = None
) -> None
```

###### `bedrock`<sup>Optional</sup> <a name="bedrock" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putResourceConfiguration.parameter.bedrock"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock">Amplifygen3IntegrationConfigurationResourceConfigurationBedrock</a>

An Amazon Bedrock model. Use with integration type aws:bedrock:model.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#bedrock | Amplifygen3IntegrationConfiguration#bedrock}

---

###### `custom`<sup>Optional</sup> <a name="custom" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putResourceConfiguration.parameter.custom"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom">Amplifygen3IntegrationConfigurationResourceConfigurationCustom</a>

A custom resource. Use with integration type custom.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#custom | Amplifygen3IntegrationConfiguration#custom}

---

###### `dsql`<sup>Optional</sup> <a name="dsql" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putResourceConfiguration.parameter.dsql"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql">Amplifygen3IntegrationConfigurationResourceConfigurationDsql</a>

An Aurora DSQL cluster. Use with integration type aws:dsql:cluster.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#dsql | Amplifygen3IntegrationConfiguration#dsql}

---

###### `s3`<sup>Optional</sup> <a name="s3" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putResourceConfiguration.parameter.s3"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3">Amplifygen3IntegrationConfigurationResourceConfigurationS3</a>

An Amazon S3 bucket. Use with integration type aws:s3:bucket.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#s3 | Amplifygen3IntegrationConfiguration#s3}

---

##### `put_tags` <a name="put_tags" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putTags"></a>

```python
def put_tags(
  value: IResolvable | typing.List[Amplifygen3IntegrationConfigurationTags]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putTags.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>]

---

##### `reset_environment_variables` <a name="reset_environment_variables" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetEnvironmentVariables"></a>

```python
def reset_environment_variables() -> None
```

##### `reset_resource_configuration` <a name="reset_resource_configuration" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetResourceConfiguration"></a>

```python
def reset_resource_configuration() -> None
```

##### `reset_tags` <a name="reset_tags" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetTags"></a>

```python
def reset_tags() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a Amplifygen3IntegrationConfiguration resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isConstruct"></a>

```python
from cdktn_provider_awscc import amplifygen3_integration_configuration

amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isTerraformElement"></a>

```python
from cdktn_provider_awscc import amplifygen3_integration_configuration

amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isTerraformResource"></a>

```python
from cdktn_provider_awscc import amplifygen3_integration_configuration

amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.generateConfigForImport"></a>

```python
from cdktn_provider_awscc import amplifygen3_integration_configuration

amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a Amplifygen3IntegrationConfiguration resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the Amplifygen3IntegrationConfiguration to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing Amplifygen3IntegrationConfiguration that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the Amplifygen3IntegrationConfiguration to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.createdAt">created_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.environmentVariables">environment_variables</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList">Amplifygen3IntegrationConfigurationEnvironmentVariablesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationArn">integration_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.resourceConfiguration">resource_configuration</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList">Amplifygen3IntegrationConfigurationTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.environmentVariablesInput">environment_variables_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationNameInput">integration_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationTypeIdInput">integration_type_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.resourceConfigurationInput">resource_configuration_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.tagsInput">tags_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationName">integration_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationTypeId">integration_type_id</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `created_at`<sup>Required</sup> <a name="created_at" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.createdAt"></a>

```python
created_at: str
```

- *Type:* str

---

##### `environment_variables`<sup>Required</sup> <a name="environment_variables" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.environmentVariables"></a>

```python
environment_variables: Amplifygen3IntegrationConfigurationEnvironmentVariablesList
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList">Amplifygen3IntegrationConfigurationEnvironmentVariablesList</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `integration_arn`<sup>Required</sup> <a name="integration_arn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationArn"></a>

```python
integration_arn: str
```

- *Type:* str

---

##### `resource_configuration`<sup>Required</sup> <a name="resource_configuration" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.resourceConfiguration"></a>

```python
resource_configuration: Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference</a>

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.tags"></a>

```python
tags: Amplifygen3IntegrationConfigurationTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList">Amplifygen3IntegrationConfigurationTagsList</a>

---

##### `environment_variables_input`<sup>Optional</sup> <a name="environment_variables_input" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.environmentVariablesInput"></a>

```python
environment_variables_input: IResolvable | typing.List[Amplifygen3IntegrationConfigurationEnvironmentVariables]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>]

---

##### `integration_name_input`<sup>Optional</sup> <a name="integration_name_input" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationNameInput"></a>

```python
integration_name_input: str
```

- *Type:* str

---

##### `integration_type_id_input`<sup>Optional</sup> <a name="integration_type_id_input" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationTypeIdInput"></a>

```python
integration_type_id_input: str
```

- *Type:* str

---

##### `resource_configuration_input`<sup>Optional</sup> <a name="resource_configuration_input" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.resourceConfigurationInput"></a>

```python
resource_configuration_input: IResolvable | Amplifygen3IntegrationConfigurationResourceConfiguration
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a>

---

##### `tags_input`<sup>Optional</sup> <a name="tags_input" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.tagsInput"></a>

```python
tags_input: IResolvable | typing.List[Amplifygen3IntegrationConfigurationTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>]

---

##### `integration_name`<sup>Required</sup> <a name="integration_name" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationName"></a>

```python
integration_name: str
```

- *Type:* str

---

##### `integration_type_id`<sup>Required</sup> <a name="integration_type_id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationTypeId"></a>

```python
integration_type_id: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### Amplifygen3IntegrationConfigurationConfig <a name="Amplifygen3IntegrationConfigurationConfig" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_integration_configuration

amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  integration_name: str,
  integration_type_id: str,
  environment_variables: IResolvable | typing.List[Amplifygen3IntegrationConfigurationEnvironmentVariables] = None,
  resource_configuration: Amplifygen3IntegrationConfigurationResourceConfiguration = None,
  tags: IResolvable | typing.List[Amplifygen3IntegrationConfigurationTags] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.integrationName">integration_name</a></code> | <code>str</code> | The name of the integration configuration. The name must be unique within the account and Region. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.integrationTypeId">integration_type_id</a></code> | <code>str</code> | The integration type, from the catalog that ListIntegrationTypes returns: aws:s3:bucket, aws:dsql:cluster, aws:bedrock:model or custom. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.environmentVariables">environment_variables</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>]</code> | The environment variables the integration provides to connected apps. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.resourceConfiguration">resource_configuration</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a></code> | The resource the integration targets. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.tags">tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>]</code> | The tags to apply to the integration configuration. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `integration_name`<sup>Required</sup> <a name="integration_name" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.integrationName"></a>

```python
integration_name: str
```

- *Type:* str

The name of the integration configuration. The name must be unique within the account and Region.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#integration_name | Amplifygen3IntegrationConfiguration#integration_name}

---

##### `integration_type_id`<sup>Required</sup> <a name="integration_type_id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.integrationTypeId"></a>

```python
integration_type_id: str
```

- *Type:* str

The integration type, from the catalog that ListIntegrationTypes returns: aws:s3:bucket, aws:dsql:cluster, aws:bedrock:model or custom.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#integration_type_id | Amplifygen3IntegrationConfiguration#integration_type_id}

---

##### `environment_variables`<sup>Optional</sup> <a name="environment_variables" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.environmentVariables"></a>

```python
environment_variables: IResolvable | typing.List[Amplifygen3IntegrationConfigurationEnvironmentVariables]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>]

The environment variables the integration provides to connected apps.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#environment_variables | Amplifygen3IntegrationConfiguration#environment_variables}

---

##### `resource_configuration`<sup>Optional</sup> <a name="resource_configuration" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.resourceConfiguration"></a>

```python
resource_configuration: Amplifygen3IntegrationConfigurationResourceConfiguration
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a>

The resource the integration targets.

The Amazon S3, Aurora DSQL and custom targets cannot be changed after creation; the Amazon Bedrock target can.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#resource_configuration | Amplifygen3IntegrationConfiguration#resource_configuration}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.tags"></a>

```python
tags: IResolvable | typing.List[Amplifygen3IntegrationConfigurationTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>]

The tags to apply to the integration configuration.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#tags | Amplifygen3IntegrationConfiguration#tags}

---

### Amplifygen3IntegrationConfigurationEnvironmentVariables <a name="Amplifygen3IntegrationConfigurationEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_integration_configuration

amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables(
  key: str = None,
  key_override: str = None,
  type: str = None,
  value: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.key">key</a></code> | <code>str</code> | The name of a variable the integration type provides. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.keyOverride">key_override</a></code> | <code>str</code> | The name that connected apps see the variable as, in place of Key. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.type">type</a></code> | <code>str</code> | Whether a custom integration's variable value is plaintext or sensitive. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.value">value</a></code> | <code>str</code> | The value of a custom integration's variable. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.key"></a>

```python
key: str
```

- *Type:* str

The name of a variable the integration type provides.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#key | Amplifygen3IntegrationConfiguration#key}

---

##### `key_override`<sup>Optional</sup> <a name="key_override" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.keyOverride"></a>

```python
key_override: str
```

- *Type:* str

The name that connected apps see the variable as, in place of Key.

Must differ from Key. Required for integration types other than custom.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#key_override | Amplifygen3IntegrationConfiguration#key_override}

---

##### `type`<sup>Optional</sup> <a name="type" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.type"></a>

```python
type: str
```

- *Type:* str

Whether a custom integration's variable value is plaintext or sensitive.

Required for custom integrations and can't be changed for an existing Key. Not allowed for other integration types.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#type | Amplifygen3IntegrationConfiguration#type}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.value"></a>

```python
value: str
```

- *Type:* str

The value of a custom integration's variable.

Write-only. CloudFormation can't detect drift on it. Not allowed for other integration types.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#value | Amplifygen3IntegrationConfiguration#value}

---

### Amplifygen3IntegrationConfigurationResourceConfiguration <a name="Amplifygen3IntegrationConfigurationResourceConfiguration" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_integration_configuration

amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration(
  bedrock: Amplifygen3IntegrationConfigurationResourceConfigurationBedrock = None,
  custom: Amplifygen3IntegrationConfigurationResourceConfigurationCustom = None,
  dsql: Amplifygen3IntegrationConfigurationResourceConfigurationDsql = None,
  s3: Amplifygen3IntegrationConfigurationResourceConfigurationS3 = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.property.bedrock">bedrock</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock">Amplifygen3IntegrationConfigurationResourceConfigurationBedrock</a></code> | An Amazon Bedrock model. Use with integration type aws:bedrock:model. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.property.custom">custom</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom">Amplifygen3IntegrationConfigurationResourceConfigurationCustom</a></code> | A custom resource. Use with integration type custom. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.property.dsql">dsql</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql">Amplifygen3IntegrationConfigurationResourceConfigurationDsql</a></code> | An Aurora DSQL cluster. Use with integration type aws:dsql:cluster. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.property.s3">s3</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3">Amplifygen3IntegrationConfigurationResourceConfigurationS3</a></code> | An Amazon S3 bucket. Use with integration type aws:s3:bucket. |

---

##### `bedrock`<sup>Optional</sup> <a name="bedrock" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.property.bedrock"></a>

```python
bedrock: Amplifygen3IntegrationConfigurationResourceConfigurationBedrock
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock">Amplifygen3IntegrationConfigurationResourceConfigurationBedrock</a>

An Amazon Bedrock model. Use with integration type aws:bedrock:model.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#bedrock | Amplifygen3IntegrationConfiguration#bedrock}

---

##### `custom`<sup>Optional</sup> <a name="custom" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.property.custom"></a>

```python
custom: Amplifygen3IntegrationConfigurationResourceConfigurationCustom
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom">Amplifygen3IntegrationConfigurationResourceConfigurationCustom</a>

A custom resource. Use with integration type custom.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#custom | Amplifygen3IntegrationConfiguration#custom}

---

##### `dsql`<sup>Optional</sup> <a name="dsql" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.property.dsql"></a>

```python
dsql: Amplifygen3IntegrationConfigurationResourceConfigurationDsql
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql">Amplifygen3IntegrationConfigurationResourceConfigurationDsql</a>

An Aurora DSQL cluster. Use with integration type aws:dsql:cluster.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#dsql | Amplifygen3IntegrationConfiguration#dsql}

---

##### `s3`<sup>Optional</sup> <a name="s3" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.property.s3"></a>

```python
s3: Amplifygen3IntegrationConfigurationResourceConfigurationS3
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3">Amplifygen3IntegrationConfigurationResourceConfigurationS3</a>

An Amazon S3 bucket. Use with integration type aws:s3:bucket.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#s3 | Amplifygen3IntegrationConfiguration#s3}

---

### Amplifygen3IntegrationConfigurationResourceConfigurationBedrock <a name="Amplifygen3IntegrationConfigurationResourceConfigurationBedrock" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_integration_configuration

amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock(
  model_id: str = None,
  region_name: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock.property.modelId">model_id</a></code> | <code>str</code> | The ID of the foundation model or system-defined inference profile. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock.property.regionName">region_name</a></code> | <code>str</code> | The Region that apps invoke Amazon Bedrock in. |

---

##### `model_id`<sup>Optional</sup> <a name="model_id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock.property.modelId"></a>

```python
model_id: str
```

- *Type:* str

The ID of the foundation model or system-defined inference profile.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#model_id | Amplifygen3IntegrationConfiguration#model_id}

---

##### `region_name`<sup>Optional</sup> <a name="region_name" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock.property.regionName"></a>

```python
region_name: str
```

- *Type:* str

The Region that apps invoke Amazon Bedrock in.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#region_name | Amplifygen3IntegrationConfiguration#region_name}

---

### Amplifygen3IntegrationConfigurationResourceConfigurationCustom <a name="Amplifygen3IntegrationConfigurationResourceConfigurationCustom" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_integration_configuration

amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom(
  resource_arn: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom.property.resourceArn">resource_arn</a></code> | <code>str</code> | The ARN of the custom resource, when the target is ARN-addressable. |

---

##### `resource_arn`<sup>Optional</sup> <a name="resource_arn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom.property.resourceArn"></a>

```python
resource_arn: str
```

- *Type:* str

The ARN of the custom resource, when the target is ARN-addressable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#resource_arn | Amplifygen3IntegrationConfiguration#resource_arn}

---

### Amplifygen3IntegrationConfigurationResourceConfigurationDsql <a name="Amplifygen3IntegrationConfigurationResourceConfigurationDsql" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_integration_configuration

amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql(
  cluster_arn: str = None,
  database_user: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql.property.clusterArn">cluster_arn</a></code> | <code>str</code> | The ARN of the Aurora DSQL cluster. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql.property.databaseUser">database_user</a></code> | <code>str</code> | The database user that apps connect as. |

---

##### `cluster_arn`<sup>Optional</sup> <a name="cluster_arn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql.property.clusterArn"></a>

```python
cluster_arn: str
```

- *Type:* str

The ARN of the Aurora DSQL cluster.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#cluster_arn | Amplifygen3IntegrationConfiguration#cluster_arn}

---

##### `database_user`<sup>Optional</sup> <a name="database_user" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql.property.databaseUser"></a>

```python
database_user: str
```

- *Type:* str

The database user that apps connect as.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#database_user | Amplifygen3IntegrationConfiguration#database_user}

---

### Amplifygen3IntegrationConfigurationResourceConfigurationS3 <a name="Amplifygen3IntegrationConfigurationResourceConfigurationS3" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_integration_configuration

amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3(
  bucket_arn: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3.property.bucketArn">bucket_arn</a></code> | <code>str</code> | The ARN of the Amazon S3 bucket. |

---

##### `bucket_arn`<sup>Optional</sup> <a name="bucket_arn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3.property.bucketArn"></a>

```python
bucket_arn: str
```

- *Type:* str

The ARN of the Amazon S3 bucket.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#bucket_arn | Amplifygen3IntegrationConfiguration#bucket_arn}

---

### Amplifygen3IntegrationConfigurationTags <a name="Amplifygen3IntegrationConfigurationTags" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_integration_configuration

amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags(
  key: str = None,
  value: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags.property.key">key</a></code> | <code>str</code> | The key name of the tag. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags.property.value">value</a></code> | <code>str</code> | The value for the tag. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags.property.key"></a>

```python
key: str
```

- *Type:* str

The key name of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#key | Amplifygen3IntegrationConfiguration#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags.property.value"></a>

```python
value: str
```

- *Type:* str

The value for the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#value | Amplifygen3IntegrationConfiguration#value}

---

## Classes <a name="Classes" id="Classes"></a>

### Amplifygen3IntegrationConfigurationEnvironmentVariablesList <a name="Amplifygen3IntegrationConfigurationEnvironmentVariablesList" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_integration_configuration

amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[Amplifygen3IntegrationConfigurationEnvironmentVariables]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>]

---


### Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference <a name="Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_integration_configuration

amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetKey">reset_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetKeyOverride">reset_key_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetType">reset_type</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetValue">reset_value</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_key` <a name="reset_key" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetKey"></a>

```python
def reset_key() -> None
```

##### `reset_key_override` <a name="reset_key_override" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetKeyOverride"></a>

```python
def reset_key_override() -> None
```

##### `reset_type` <a name="reset_type" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetType"></a>

```python
def reset_type() -> None
```

##### `reset_value` <a name="reset_value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetValue"></a>

```python
def reset_value() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyInput">key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyOverrideInput">key_override_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.typeInput">type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.valueInput">value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyOverride">key_override</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.type">type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `key_input`<sup>Optional</sup> <a name="key_input" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyInput"></a>

```python
key_input: str
```

- *Type:* str

---

##### `key_override_input`<sup>Optional</sup> <a name="key_override_input" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyOverrideInput"></a>

```python
key_override_input: str
```

- *Type:* str

---

##### `type_input`<sup>Optional</sup> <a name="type_input" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.typeInput"></a>

```python
type_input: str
```

- *Type:* str

---

##### `value_input`<sup>Optional</sup> <a name="value_input" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.valueInput"></a>

```python
value_input: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `key_override`<sup>Required</sup> <a name="key_override" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyOverride"></a>

```python
key_override: str
```

- *Type:* str

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.type"></a>

```python
type: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3IntegrationConfigurationEnvironmentVariables
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>

---


### Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference <a name="Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_integration_configuration

amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resetModelId">reset_model_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resetRegionName">reset_region_name</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_model_id` <a name="reset_model_id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resetModelId"></a>

```python
def reset_model_id() -> None
```

##### `reset_region_name` <a name="reset_region_name" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resetRegionName"></a>

```python
def reset_region_name() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.modelIdInput">model_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.regionNameInput">region_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.modelId">model_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.regionName">region_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock">Amplifygen3IntegrationConfigurationResourceConfigurationBedrock</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `model_id_input`<sup>Optional</sup> <a name="model_id_input" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.modelIdInput"></a>

```python
model_id_input: str
```

- *Type:* str

---

##### `region_name_input`<sup>Optional</sup> <a name="region_name_input" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.regionNameInput"></a>

```python
region_name_input: str
```

- *Type:* str

---

##### `model_id`<sup>Required</sup> <a name="model_id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.modelId"></a>

```python
model_id: str
```

- *Type:* str

---

##### `region_name`<sup>Required</sup> <a name="region_name" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.regionName"></a>

```python
region_name: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3IntegrationConfigurationResourceConfigurationBedrock
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock">Amplifygen3IntegrationConfigurationResourceConfigurationBedrock</a>

---


### Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference <a name="Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_integration_configuration

amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.resetResourceArn">reset_resource_arn</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_resource_arn` <a name="reset_resource_arn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.resetResourceArn"></a>

```python
def reset_resource_arn() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.resourceArnInput">resource_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.resourceArn">resource_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom">Amplifygen3IntegrationConfigurationResourceConfigurationCustom</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `resource_arn_input`<sup>Optional</sup> <a name="resource_arn_input" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.resourceArnInput"></a>

```python
resource_arn_input: str
```

- *Type:* str

---

##### `resource_arn`<sup>Required</sup> <a name="resource_arn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.resourceArn"></a>

```python
resource_arn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3IntegrationConfigurationResourceConfigurationCustom
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom">Amplifygen3IntegrationConfigurationResourceConfigurationCustom</a>

---


### Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference <a name="Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_integration_configuration

amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resetClusterArn">reset_cluster_arn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resetDatabaseUser">reset_database_user</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_cluster_arn` <a name="reset_cluster_arn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resetClusterArn"></a>

```python
def reset_cluster_arn() -> None
```

##### `reset_database_user` <a name="reset_database_user" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resetDatabaseUser"></a>

```python
def reset_database_user() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.clusterArnInput">cluster_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.databaseUserInput">database_user_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.clusterArn">cluster_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.databaseUser">database_user</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql">Amplifygen3IntegrationConfigurationResourceConfigurationDsql</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `cluster_arn_input`<sup>Optional</sup> <a name="cluster_arn_input" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.clusterArnInput"></a>

```python
cluster_arn_input: str
```

- *Type:* str

---

##### `database_user_input`<sup>Optional</sup> <a name="database_user_input" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.databaseUserInput"></a>

```python
database_user_input: str
```

- *Type:* str

---

##### `cluster_arn`<sup>Required</sup> <a name="cluster_arn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.clusterArn"></a>

```python
cluster_arn: str
```

- *Type:* str

---

##### `database_user`<sup>Required</sup> <a name="database_user" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.databaseUser"></a>

```python
database_user: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3IntegrationConfigurationResourceConfigurationDsql
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql">Amplifygen3IntegrationConfigurationResourceConfigurationDsql</a>

---


### Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference <a name="Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_integration_configuration

amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putBedrock">put_bedrock</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putCustom">put_custom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putDsql">put_dsql</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putS3">put_s3</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetBedrock">reset_bedrock</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetCustom">reset_custom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetDsql">reset_dsql</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetS3">reset_s3</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_bedrock` <a name="put_bedrock" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putBedrock"></a>

```python
def put_bedrock(
  model_id: str = None,
  region_name: str = None
) -> None
```

###### `model_id`<sup>Optional</sup> <a name="model_id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putBedrock.parameter.modelId"></a>

- *Type:* str

The ID of the foundation model or system-defined inference profile.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#model_id | Amplifygen3IntegrationConfiguration#model_id}

---

###### `region_name`<sup>Optional</sup> <a name="region_name" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putBedrock.parameter.regionName"></a>

- *Type:* str

The Region that apps invoke Amazon Bedrock in.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#region_name | Amplifygen3IntegrationConfiguration#region_name}

---

##### `put_custom` <a name="put_custom" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putCustom"></a>

```python
def put_custom(
  resource_arn: str = None
) -> None
```

###### `resource_arn`<sup>Optional</sup> <a name="resource_arn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putCustom.parameter.resourceArn"></a>

- *Type:* str

The ARN of the custom resource, when the target is ARN-addressable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#resource_arn | Amplifygen3IntegrationConfiguration#resource_arn}

---

##### `put_dsql` <a name="put_dsql" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putDsql"></a>

```python
def put_dsql(
  cluster_arn: str = None,
  database_user: str = None
) -> None
```

###### `cluster_arn`<sup>Optional</sup> <a name="cluster_arn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putDsql.parameter.clusterArn"></a>

- *Type:* str

The ARN of the Aurora DSQL cluster.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#cluster_arn | Amplifygen3IntegrationConfiguration#cluster_arn}

---

###### `database_user`<sup>Optional</sup> <a name="database_user" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putDsql.parameter.databaseUser"></a>

- *Type:* str

The database user that apps connect as.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#database_user | Amplifygen3IntegrationConfiguration#database_user}

---

##### `put_s3` <a name="put_s3" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putS3"></a>

```python
def put_s3(
  bucket_arn: str = None
) -> None
```

###### `bucket_arn`<sup>Optional</sup> <a name="bucket_arn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putS3.parameter.bucketArn"></a>

- *Type:* str

The ARN of the Amazon S3 bucket.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#bucket_arn | Amplifygen3IntegrationConfiguration#bucket_arn}

---

##### `reset_bedrock` <a name="reset_bedrock" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetBedrock"></a>

```python
def reset_bedrock() -> None
```

##### `reset_custom` <a name="reset_custom" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetCustom"></a>

```python
def reset_custom() -> None
```

##### `reset_dsql` <a name="reset_dsql" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetDsql"></a>

```python
def reset_dsql() -> None
```

##### `reset_s3` <a name="reset_s3" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetS3"></a>

```python
def reset_s3() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.bedrock">bedrock</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.custom">custom</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.dsql">dsql</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.s3">s3</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.bedrockInput">bedrock_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock">Amplifygen3IntegrationConfigurationResourceConfigurationBedrock</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.customInput">custom_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom">Amplifygen3IntegrationConfigurationResourceConfigurationCustom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.dsqlInput">dsql_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql">Amplifygen3IntegrationConfigurationResourceConfigurationDsql</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.s3Input">s3_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3">Amplifygen3IntegrationConfigurationResourceConfigurationS3</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `bedrock`<sup>Required</sup> <a name="bedrock" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.bedrock"></a>

```python
bedrock: Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference</a>

---

##### `custom`<sup>Required</sup> <a name="custom" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.custom"></a>

```python
custom: Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference</a>

---

##### `dsql`<sup>Required</sup> <a name="dsql" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.dsql"></a>

```python
dsql: Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference</a>

---

##### `s3`<sup>Required</sup> <a name="s3" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.s3"></a>

```python
s3: Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference</a>

---

##### `bedrock_input`<sup>Optional</sup> <a name="bedrock_input" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.bedrockInput"></a>

```python
bedrock_input: IResolvable | Amplifygen3IntegrationConfigurationResourceConfigurationBedrock
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock">Amplifygen3IntegrationConfigurationResourceConfigurationBedrock</a>

---

##### `custom_input`<sup>Optional</sup> <a name="custom_input" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.customInput"></a>

```python
custom_input: IResolvable | Amplifygen3IntegrationConfigurationResourceConfigurationCustom
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom">Amplifygen3IntegrationConfigurationResourceConfigurationCustom</a>

---

##### `dsql_input`<sup>Optional</sup> <a name="dsql_input" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.dsqlInput"></a>

```python
dsql_input: IResolvable | Amplifygen3IntegrationConfigurationResourceConfigurationDsql
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql">Amplifygen3IntegrationConfigurationResourceConfigurationDsql</a>

---

##### `s3_input`<sup>Optional</sup> <a name="s3_input" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.s3Input"></a>

```python
s3_input: IResolvable | Amplifygen3IntegrationConfigurationResourceConfigurationS3
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3">Amplifygen3IntegrationConfigurationResourceConfigurationS3</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3IntegrationConfigurationResourceConfiguration
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a>

---


### Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference <a name="Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_integration_configuration

amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.resetBucketArn">reset_bucket_arn</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_bucket_arn` <a name="reset_bucket_arn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.resetBucketArn"></a>

```python
def reset_bucket_arn() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.bucketArnInput">bucket_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.bucketArn">bucket_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3">Amplifygen3IntegrationConfigurationResourceConfigurationS3</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `bucket_arn_input`<sup>Optional</sup> <a name="bucket_arn_input" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.bucketArnInput"></a>

```python
bucket_arn_input: str
```

- *Type:* str

---

##### `bucket_arn`<sup>Required</sup> <a name="bucket_arn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.bucketArn"></a>

```python
bucket_arn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3IntegrationConfigurationResourceConfigurationS3
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3">Amplifygen3IntegrationConfigurationResourceConfigurationS3</a>

---


### Amplifygen3IntegrationConfigurationTagsList <a name="Amplifygen3IntegrationConfigurationTagsList" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_integration_configuration

amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> Amplifygen3IntegrationConfigurationTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[Amplifygen3IntegrationConfigurationTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>]

---


### Amplifygen3IntegrationConfigurationTagsOutputReference <a name="Amplifygen3IntegrationConfigurationTagsOutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_integration_configuration

amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.resetKey">reset_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.resetValue">reset_value</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_key` <a name="reset_key" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.resetKey"></a>

```python
def reset_key() -> None
```

##### `reset_value` <a name="reset_value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.resetValue"></a>

```python
def reset_value() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.keyInput">key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.valueInput">value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `key_input`<sup>Optional</sup> <a name="key_input" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.keyInput"></a>

```python
key_input: str
```

- *Type:* str

---

##### `value_input`<sup>Optional</sup> <a name="value_input" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.valueInput"></a>

```python
value_input: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3IntegrationConfigurationTags
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>

---



