# `amplifygen3Environment` Submodule <a name="`amplifygen3Environment` Submodule" id="@cdktn/provider-awscc.amplifygen3Environment"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### Amplifygen3Environment <a name="Amplifygen3Environment" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment"></a>

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment awscc_amplifygen3_environment}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3Environment(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  app_name: str,
  environment_name: str,
  environment_role_arn: str,
  backend: Amplifygen3EnvironmentBackend = None,
  environment_role_permission_mode: str = None,
  environment_variables: IResolvable | typing.List[Amplifygen3EnvironmentEnvironmentVariables] = None,
  gradual_rollout_config: Amplifygen3EnvironmentGradualRolloutConfig = None,
  network_config: Amplifygen3EnvironmentNetworkConfig = None,
  source_config: Amplifygen3EnvironmentSourceConfig = None,
  tags: IResolvable | typing.List[Amplifygen3EnvironmentTags] = None,
  waf_log_configs: IResolvable | typing.List[Amplifygen3EnvironmentWafLogConfigs] = None,
  web: Amplifygen3EnvironmentWeb = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.appName">app_name</a></code> | <code>str</code> | The name of the app the environment belongs to. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.environmentName">environment_name</a></code> | <code>str</code> | The name of the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.environmentRoleArn">environment_role_arn</a></code> | <code>str</code> | The ARN of the IAM role that the environment's compute assumes. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.backend">backend</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend">Amplifygen3EnvironmentBackend</a></code> | Backend settings for the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.environmentRolePermissionMode">environment_role_permission_mode</a></code> | <code>str</code> | SCOPED limits the role with session policies; FULL assumes it with its full permissions. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.environmentVariables">environment_variables</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables">Amplifygen3EnvironmentEnvironmentVariables</a>]</code> | Environment variables for the environment. Changes take effect on the next deployment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.gradualRolloutConfig">gradual_rollout_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig">Amplifygen3EnvironmentGradualRolloutConfig</a></code> | How deployments roll out to the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.networkConfig">network_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig">Amplifygen3EnvironmentNetworkConfig</a></code> | The network connectors that the environment's build and runtime compute use. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.sourceConfig">source_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig">Amplifygen3EnvironmentSourceConfig</a></code> | The source configuration of the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.tags">tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags">Amplifygen3EnvironmentTags</a>]</code> | Tags to apply to the resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.wafLogConfigs">waf_log_configs</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs">Amplifygen3EnvironmentWafLogConfigs</a>]</code> | WAF log delivery settings. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.web">web</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb">Amplifygen3EnvironmentWeb</a></code> | Web hosting settings for the environment. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `app_name`<sup>Required</sup> <a name="app_name" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.appName"></a>

- *Type:* str

The name of the app the environment belongs to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#app_name Amplifygen3Environment#app_name}

---

##### `environment_name`<sup>Required</sup> <a name="environment_name" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.environmentName"></a>

- *Type:* str

The name of the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#environment_name Amplifygen3Environment#environment_name}

---

##### `environment_role_arn`<sup>Required</sup> <a name="environment_role_arn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.environmentRoleArn"></a>

- *Type:* str

The ARN of the IAM role that the environment's compute assumes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#environment_role_arn Amplifygen3Environment#environment_role_arn}

---

##### `backend`<sup>Optional</sup> <a name="backend" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.backend"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend">Amplifygen3EnvironmentBackend</a>

Backend settings for the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#backend Amplifygen3Environment#backend}

---

##### `environment_role_permission_mode`<sup>Optional</sup> <a name="environment_role_permission_mode" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.environmentRolePermissionMode"></a>

- *Type:* str

SCOPED limits the role with session policies; FULL assumes it with its full permissions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#environment_role_permission_mode Amplifygen3Environment#environment_role_permission_mode}

---

##### `environment_variables`<sup>Optional</sup> <a name="environment_variables" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.environmentVariables"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables">Amplifygen3EnvironmentEnvironmentVariables</a>]

Environment variables for the environment. Changes take effect on the next deployment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#environment_variables Amplifygen3Environment#environment_variables}

---

##### `gradual_rollout_config`<sup>Optional</sup> <a name="gradual_rollout_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.gradualRolloutConfig"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig">Amplifygen3EnvironmentGradualRolloutConfig</a>

How deployments roll out to the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#gradual_rollout_config Amplifygen3Environment#gradual_rollout_config}

---

##### `network_config`<sup>Optional</sup> <a name="network_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.networkConfig"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig">Amplifygen3EnvironmentNetworkConfig</a>

The network connectors that the environment's build and runtime compute use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#network_config Amplifygen3Environment#network_config}

---

##### `source_config`<sup>Optional</sup> <a name="source_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.sourceConfig"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig">Amplifygen3EnvironmentSourceConfig</a>

The source configuration of the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#source_config Amplifygen3Environment#source_config}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.tags"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags">Amplifygen3EnvironmentTags</a>]

Tags to apply to the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#tags Amplifygen3Environment#tags}

---

##### `waf_log_configs`<sup>Optional</sup> <a name="waf_log_configs" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.wafLogConfigs"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs">Amplifygen3EnvironmentWafLogConfigs</a>]

WAF log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#waf_log_configs Amplifygen3Environment#waf_log_configs}

---

##### `web`<sup>Optional</sup> <a name="web" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.web"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb">Amplifygen3EnvironmentWeb</a>

Web hosting settings for the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#web Amplifygen3Environment#web}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putBackend">put_backend</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putEnvironmentVariables">put_environment_variables</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putGradualRolloutConfig">put_gradual_rollout_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putNetworkConfig">put_network_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putSourceConfig">put_source_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putTags">put_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putWafLogConfigs">put_waf_log_configs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putWeb">put_web</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetBackend">reset_backend</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetEnvironmentRolePermissionMode">reset_environment_role_permission_mode</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetEnvironmentVariables">reset_environment_variables</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetGradualRolloutConfig">reset_gradual_rollout_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetNetworkConfig">reset_network_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetSourceConfig">reset_source_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetTags">reset_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetWafLogConfigs">reset_waf_log_configs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetWeb">reset_web</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_backend` <a name="put_backend" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putBackend"></a>

```python
def put_backend(
  auth: str = None,
  database: Amplifygen3EnvironmentBackendDatabase = None,
  database_log_config: Amplifygen3EnvironmentBackendDatabaseLogConfig = None
) -> None
```

###### `auth`<sup>Optional</sup> <a name="auth" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putBackend.parameter.auth"></a>

- *Type:* str

The authentication configuration document.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#auth Amplifygen3Environment#auth}

---

###### `database`<sup>Optional</sup> <a name="database" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putBackend.parameter.database"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase">Amplifygen3EnvironmentBackendDatabase</a>

Database settings for the environment's backend.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#database Amplifygen3Environment#database}

---

###### `database_log_config`<sup>Optional</sup> <a name="database_log_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putBackend.parameter.databaseLogConfig"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig">Amplifygen3EnvironmentBackendDatabaseLogConfig</a>

Database log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#database_log_config Amplifygen3Environment#database_log_config}

---

##### `put_environment_variables` <a name="put_environment_variables" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putEnvironmentVariables"></a>

```python
def put_environment_variables(
  value: IResolvable | typing.List[Amplifygen3EnvironmentEnvironmentVariables]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putEnvironmentVariables.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables">Amplifygen3EnvironmentEnvironmentVariables</a>]

---

##### `put_gradual_rollout_config` <a name="put_gradual_rollout_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putGradualRolloutConfig"></a>

```python
def put_gradual_rollout_config(
  preset_config: Amplifygen3EnvironmentGradualRolloutConfigPresetConfig = None
) -> None
```

###### `preset_config`<sup>Optional</sup> <a name="preset_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putGradualRolloutConfig.parameter.presetConfig"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig">Amplifygen3EnvironmentGradualRolloutConfigPresetConfig</a>

A preset gradual rollout strategy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#preset_config Amplifygen3Environment#preset_config}

---

##### `put_network_config` <a name="put_network_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putNetworkConfig"></a>

```python
def put_network_config(
  build_network_connector_arn: str = None,
  compute_network_connector_arn: str = None
) -> None
```

###### `build_network_connector_arn`<sup>Optional</sup> <a name="build_network_connector_arn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putNetworkConfig.parameter.buildNetworkConnectorArn"></a>

- *Type:* str

The ARN of the network connector that builds use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#build_network_connector_arn Amplifygen3Environment#build_network_connector_arn}

---

###### `compute_network_connector_arn`<sup>Optional</sup> <a name="compute_network_connector_arn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putNetworkConfig.parameter.computeNetworkConnectorArn"></a>

- *Type:* str

The ARN of the network connector that runtime compute uses.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#compute_network_connector_arn Amplifygen3Environment#compute_network_connector_arn}

---

##### `put_source_config` <a name="put_source_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putSourceConfig"></a>

```python
def put_source_config(
  git_source: Amplifygen3EnvironmentSourceConfigGitSource = None
) -> None
```

###### `git_source`<sup>Optional</sup> <a name="git_source" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putSourceConfig.parameter.gitSource"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource">Amplifygen3EnvironmentSourceConfigGitSource</a>

The Git branches the environment deploys from.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#git_source Amplifygen3Environment#git_source}

---

##### `put_tags` <a name="put_tags" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putTags"></a>

```python
def put_tags(
  value: IResolvable | typing.List[Amplifygen3EnvironmentTags]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putTags.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags">Amplifygen3EnvironmentTags</a>]

---

##### `put_waf_log_configs` <a name="put_waf_log_configs" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putWafLogConfigs"></a>

```python
def put_waf_log_configs(
  value: IResolvable | typing.List[Amplifygen3EnvironmentWafLogConfigs]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putWafLogConfigs.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs">Amplifygen3EnvironmentWafLogConfigs</a>]

---

##### `put_web` <a name="put_web" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putWeb"></a>

```python
def put_web(
  access_log_config: Amplifygen3EnvironmentWebAccessLogConfig = None,
  environment_alias_config: Amplifygen3EnvironmentWebEnvironmentAliasConfig = None,
  skew_protection_config: Amplifygen3EnvironmentWebSkewProtectionConfig = None
) -> None
```

###### `access_log_config`<sup>Optional</sup> <a name="access_log_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putWeb.parameter.accessLogConfig"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig">Amplifygen3EnvironmentWebAccessLogConfig</a>

Access log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#access_log_config Amplifygen3Environment#access_log_config}

---

###### `environment_alias_config`<sup>Optional</sup> <a name="environment_alias_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putWeb.parameter.environmentAliasConfig"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig">Amplifygen3EnvironmentWebEnvironmentAliasConfig</a>

How the environment alias routes traffic.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#environment_alias_config Amplifygen3Environment#environment_alias_config}

---

###### `skew_protection_config`<sup>Optional</sup> <a name="skew_protection_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putWeb.parameter.skewProtectionConfig"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig">Amplifygen3EnvironmentWebSkewProtectionConfig</a>

Skew protection settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#skew_protection_config Amplifygen3Environment#skew_protection_config}

---

##### `reset_backend` <a name="reset_backend" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetBackend"></a>

```python
def reset_backend() -> None
```

##### `reset_environment_role_permission_mode` <a name="reset_environment_role_permission_mode" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetEnvironmentRolePermissionMode"></a>

```python
def reset_environment_role_permission_mode() -> None
```

##### `reset_environment_variables` <a name="reset_environment_variables" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetEnvironmentVariables"></a>

```python
def reset_environment_variables() -> None
```

##### `reset_gradual_rollout_config` <a name="reset_gradual_rollout_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetGradualRolloutConfig"></a>

```python
def reset_gradual_rollout_config() -> None
```

##### `reset_network_config` <a name="reset_network_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetNetworkConfig"></a>

```python
def reset_network_config() -> None
```

##### `reset_source_config` <a name="reset_source_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetSourceConfig"></a>

```python
def reset_source_config() -> None
```

##### `reset_tags` <a name="reset_tags" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetTags"></a>

```python
def reset_tags() -> None
```

##### `reset_waf_log_configs` <a name="reset_waf_log_configs" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetWafLogConfigs"></a>

```python
def reset_waf_log_configs() -> None
```

##### `reset_web` <a name="reset_web" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetWeb"></a>

```python
def reset_web() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a Amplifygen3Environment resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isConstruct"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3Environment.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isTerraformElement"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3Environment.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isTerraformResource"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3Environment.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.generateConfigForImport"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3Environment.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a Amplifygen3Environment resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the Amplifygen3Environment to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing Amplifygen3Environment that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the Amplifygen3Environment to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.backend">backend</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference">Amplifygen3EnvironmentBackendOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.createdAt">created_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentArn">environment_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentVariables">environment_variables</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList">Amplifygen3EnvironmentEnvironmentVariablesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.gradualRolloutConfig">gradual_rollout_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference">Amplifygen3EnvironmentGradualRolloutConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.networkConfig">network_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference">Amplifygen3EnvironmentNetworkConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.sourceConfig">source_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference">Amplifygen3EnvironmentSourceConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList">Amplifygen3EnvironmentTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.type">type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.wafLogConfigs">waf_log_configs</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList">Amplifygen3EnvironmentWafLogConfigsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.web">web</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference">Amplifygen3EnvironmentWebOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.appNameInput">app_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.backendInput">backend_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend">Amplifygen3EnvironmentBackend</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentNameInput">environment_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentRoleArnInput">environment_role_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentRolePermissionModeInput">environment_role_permission_mode_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentVariablesInput">environment_variables_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables">Amplifygen3EnvironmentEnvironmentVariables</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.gradualRolloutConfigInput">gradual_rollout_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig">Amplifygen3EnvironmentGradualRolloutConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.networkConfigInput">network_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig">Amplifygen3EnvironmentNetworkConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.sourceConfigInput">source_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig">Amplifygen3EnvironmentSourceConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.tagsInput">tags_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags">Amplifygen3EnvironmentTags</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.wafLogConfigsInput">waf_log_configs_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs">Amplifygen3EnvironmentWafLogConfigs</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.webInput">web_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb">Amplifygen3EnvironmentWeb</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.appName">app_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentName">environment_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentRoleArn">environment_role_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentRolePermissionMode">environment_role_permission_mode</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `backend`<sup>Required</sup> <a name="backend" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.backend"></a>

```python
backend: Amplifygen3EnvironmentBackendOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference">Amplifygen3EnvironmentBackendOutputReference</a>

---

##### `created_at`<sup>Required</sup> <a name="created_at" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.createdAt"></a>

```python
created_at: str
```

- *Type:* str

---

##### `environment_arn`<sup>Required</sup> <a name="environment_arn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentArn"></a>

```python
environment_arn: str
```

- *Type:* str

---

##### `environment_variables`<sup>Required</sup> <a name="environment_variables" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentVariables"></a>

```python
environment_variables: Amplifygen3EnvironmentEnvironmentVariablesList
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList">Amplifygen3EnvironmentEnvironmentVariablesList</a>

---

##### `gradual_rollout_config`<sup>Required</sup> <a name="gradual_rollout_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.gradualRolloutConfig"></a>

```python
gradual_rollout_config: Amplifygen3EnvironmentGradualRolloutConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference">Amplifygen3EnvironmentGradualRolloutConfigOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `network_config`<sup>Required</sup> <a name="network_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.networkConfig"></a>

```python
network_config: Amplifygen3EnvironmentNetworkConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference">Amplifygen3EnvironmentNetworkConfigOutputReference</a>

---

##### `source_config`<sup>Required</sup> <a name="source_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.sourceConfig"></a>

```python
source_config: Amplifygen3EnvironmentSourceConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference">Amplifygen3EnvironmentSourceConfigOutputReference</a>

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.tags"></a>

```python
tags: Amplifygen3EnvironmentTagsList
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList">Amplifygen3EnvironmentTagsList</a>

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.type"></a>

```python
type: str
```

- *Type:* str

---

##### `waf_log_configs`<sup>Required</sup> <a name="waf_log_configs" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.wafLogConfigs"></a>

```python
waf_log_configs: Amplifygen3EnvironmentWafLogConfigsList
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList">Amplifygen3EnvironmentWafLogConfigsList</a>

---

##### `web`<sup>Required</sup> <a name="web" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.web"></a>

```python
web: Amplifygen3EnvironmentWebOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference">Amplifygen3EnvironmentWebOutputReference</a>

---

##### `app_name_input`<sup>Optional</sup> <a name="app_name_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.appNameInput"></a>

```python
app_name_input: str
```

- *Type:* str

---

##### `backend_input`<sup>Optional</sup> <a name="backend_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.backendInput"></a>

```python
backend_input: IResolvable | Amplifygen3EnvironmentBackend
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend">Amplifygen3EnvironmentBackend</a>

---

##### `environment_name_input`<sup>Optional</sup> <a name="environment_name_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentNameInput"></a>

```python
environment_name_input: str
```

- *Type:* str

---

##### `environment_role_arn_input`<sup>Optional</sup> <a name="environment_role_arn_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentRoleArnInput"></a>

```python
environment_role_arn_input: str
```

- *Type:* str

---

##### `environment_role_permission_mode_input`<sup>Optional</sup> <a name="environment_role_permission_mode_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentRolePermissionModeInput"></a>

```python
environment_role_permission_mode_input: str
```

- *Type:* str

---

##### `environment_variables_input`<sup>Optional</sup> <a name="environment_variables_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentVariablesInput"></a>

```python
environment_variables_input: IResolvable | typing.List[Amplifygen3EnvironmentEnvironmentVariables]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables">Amplifygen3EnvironmentEnvironmentVariables</a>]

---

##### `gradual_rollout_config_input`<sup>Optional</sup> <a name="gradual_rollout_config_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.gradualRolloutConfigInput"></a>

```python
gradual_rollout_config_input: IResolvable | Amplifygen3EnvironmentGradualRolloutConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig">Amplifygen3EnvironmentGradualRolloutConfig</a>

---

##### `network_config_input`<sup>Optional</sup> <a name="network_config_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.networkConfigInput"></a>

```python
network_config_input: IResolvable | Amplifygen3EnvironmentNetworkConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig">Amplifygen3EnvironmentNetworkConfig</a>

---

##### `source_config_input`<sup>Optional</sup> <a name="source_config_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.sourceConfigInput"></a>

```python
source_config_input: IResolvable | Amplifygen3EnvironmentSourceConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig">Amplifygen3EnvironmentSourceConfig</a>

---

##### `tags_input`<sup>Optional</sup> <a name="tags_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.tagsInput"></a>

```python
tags_input: IResolvable | typing.List[Amplifygen3EnvironmentTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags">Amplifygen3EnvironmentTags</a>]

---

##### `waf_log_configs_input`<sup>Optional</sup> <a name="waf_log_configs_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.wafLogConfigsInput"></a>

```python
waf_log_configs_input: IResolvable | typing.List[Amplifygen3EnvironmentWafLogConfigs]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs">Amplifygen3EnvironmentWafLogConfigs</a>]

---

##### `web_input`<sup>Optional</sup> <a name="web_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.webInput"></a>

```python
web_input: IResolvable | Amplifygen3EnvironmentWeb
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb">Amplifygen3EnvironmentWeb</a>

---

##### `app_name`<sup>Required</sup> <a name="app_name" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.appName"></a>

```python
app_name: str
```

- *Type:* str

---

##### `environment_name`<sup>Required</sup> <a name="environment_name" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentName"></a>

```python
environment_name: str
```

- *Type:* str

---

##### `environment_role_arn`<sup>Required</sup> <a name="environment_role_arn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentRoleArn"></a>

```python
environment_role_arn: str
```

- *Type:* str

---

##### `environment_role_permission_mode`<sup>Required</sup> <a name="environment_role_permission_mode" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentRolePermissionMode"></a>

```python
environment_role_permission_mode: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### Amplifygen3EnvironmentBackend <a name="Amplifygen3EnvironmentBackend" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentBackend(
  auth: str = None,
  database: Amplifygen3EnvironmentBackendDatabase = None,
  database_log_config: Amplifygen3EnvironmentBackendDatabaseLogConfig = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend.property.auth">auth</a></code> | <code>str</code> | The authentication configuration document. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend.property.database">database</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase">Amplifygen3EnvironmentBackendDatabase</a></code> | Database settings for the environment's backend. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend.property.databaseLogConfig">database_log_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig">Amplifygen3EnvironmentBackendDatabaseLogConfig</a></code> | Database log delivery settings. |

---

##### `auth`<sup>Optional</sup> <a name="auth" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend.property.auth"></a>

```python
auth: str
```

- *Type:* str

The authentication configuration document.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#auth Amplifygen3Environment#auth}

---

##### `database`<sup>Optional</sup> <a name="database" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend.property.database"></a>

```python
database: Amplifygen3EnvironmentBackendDatabase
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase">Amplifygen3EnvironmentBackendDatabase</a>

Database settings for the environment's backend.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#database Amplifygen3Environment#database}

---

##### `database_log_config`<sup>Optional</sup> <a name="database_log_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend.property.databaseLogConfig"></a>

```python
database_log_config: Amplifygen3EnvironmentBackendDatabaseLogConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig">Amplifygen3EnvironmentBackendDatabaseLogConfig</a>

Database log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#database_log_config Amplifygen3Environment#database_log_config}

---

### Amplifygen3EnvironmentBackendDatabase <a name="Amplifygen3EnvironmentBackendDatabase" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase(
  backup_retention_days: typing.Union[int, float] = None,
  max_backend_capacity_units: typing.Union[int, float] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase.property.backupRetentionDays">backup_retention_days</a></code> | <code>typing.Union[int, float]</code> | The number of days to keep database backups. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase.property.maxBackendCapacityUnits">max_backend_capacity_units</a></code> | <code>typing.Union[int, float]</code> | The maximum backend capacity units. |

---

##### `backup_retention_days`<sup>Optional</sup> <a name="backup_retention_days" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase.property.backupRetentionDays"></a>

```python
backup_retention_days: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The number of days to keep database backups.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#backup_retention_days Amplifygen3Environment#backup_retention_days}

---

##### `max_backend_capacity_units`<sup>Optional</sup> <a name="max_backend_capacity_units" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase.property.maxBackendCapacityUnits"></a>

```python
max_backend_capacity_units: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The maximum backend capacity units.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#max_backend_capacity_units Amplifygen3Environment#max_backend_capacity_units}

---

### Amplifygen3EnvironmentBackendDatabaseLogConfig <a name="Amplifygen3EnvironmentBackendDatabaseLogConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig(
  cloudwatch_logs_config: Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig = None,
  s3_config: Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig.property.cloudwatchLogsConfig">cloudwatch_logs_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a></code> | Delivery of database logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig.property.s3Config">s3_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config</a></code> | Delivery of database logs to Amazon S3. |

---

##### `cloudwatch_logs_config`<sup>Optional</sup> <a name="cloudwatch_logs_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig.property.cloudwatchLogsConfig"></a>

```python
cloudwatch_logs_config: Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a>

Delivery of database logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#cloudwatch_logs_config Amplifygen3Environment#cloudwatch_logs_config}

---

##### `s3_config`<sup>Optional</sup> <a name="s3_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig.property.s3Config"></a>

```python
s3_config: Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config</a>

Delivery of database logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#s3_config Amplifygen3Environment#s3_config}

---

### Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig <a name="Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig(
  sampling_rate: typing.Union[int, float] = None,
  status: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.status">status</a></code> | <code>str</code> | Whether delivery is enabled. |

---

##### `sampling_rate`<sup>Optional</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#sampling_rate Amplifygen3Environment#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.status"></a>

```python
status: str
```

- *Type:* str

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

### Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config <a name="Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config(
  bucket_arn: str = None,
  sampling_rate: typing.Union[int, float] = None,
  status: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config.property.bucketArn">bucket_arn</a></code> | <code>str</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config.property.status">status</a></code> | <code>str</code> | Whether delivery is enabled. |

---

##### `bucket_arn`<sup>Optional</sup> <a name="bucket_arn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config.property.bucketArn"></a>

```python
bucket_arn: str
```

- *Type:* str

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#bucket_arn Amplifygen3Environment#bucket_arn}

---

##### `sampling_rate`<sup>Optional</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#sampling_rate Amplifygen3Environment#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config.property.status"></a>

```python
status: str
```

- *Type:* str

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

### Amplifygen3EnvironmentConfig <a name="Amplifygen3EnvironmentConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  app_name: str,
  environment_name: str,
  environment_role_arn: str,
  backend: Amplifygen3EnvironmentBackend = None,
  environment_role_permission_mode: str = None,
  environment_variables: IResolvable | typing.List[Amplifygen3EnvironmentEnvironmentVariables] = None,
  gradual_rollout_config: Amplifygen3EnvironmentGradualRolloutConfig = None,
  network_config: Amplifygen3EnvironmentNetworkConfig = None,
  source_config: Amplifygen3EnvironmentSourceConfig = None,
  tags: IResolvable | typing.List[Amplifygen3EnvironmentTags] = None,
  waf_log_configs: IResolvable | typing.List[Amplifygen3EnvironmentWafLogConfigs] = None,
  web: Amplifygen3EnvironmentWeb = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.appName">app_name</a></code> | <code>str</code> | The name of the app the environment belongs to. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.environmentName">environment_name</a></code> | <code>str</code> | The name of the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.environmentRoleArn">environment_role_arn</a></code> | <code>str</code> | The ARN of the IAM role that the environment's compute assumes. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.backend">backend</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend">Amplifygen3EnvironmentBackend</a></code> | Backend settings for the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.environmentRolePermissionMode">environment_role_permission_mode</a></code> | <code>str</code> | SCOPED limits the role with session policies; FULL assumes it with its full permissions. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.environmentVariables">environment_variables</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables">Amplifygen3EnvironmentEnvironmentVariables</a>]</code> | Environment variables for the environment. Changes take effect on the next deployment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.gradualRolloutConfig">gradual_rollout_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig">Amplifygen3EnvironmentGradualRolloutConfig</a></code> | How deployments roll out to the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.networkConfig">network_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig">Amplifygen3EnvironmentNetworkConfig</a></code> | The network connectors that the environment's build and runtime compute use. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.sourceConfig">source_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig">Amplifygen3EnvironmentSourceConfig</a></code> | The source configuration of the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.tags">tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags">Amplifygen3EnvironmentTags</a>]</code> | Tags to apply to the resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.wafLogConfigs">waf_log_configs</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs">Amplifygen3EnvironmentWafLogConfigs</a>]</code> | WAF log delivery settings. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.web">web</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb">Amplifygen3EnvironmentWeb</a></code> | Web hosting settings for the environment. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `app_name`<sup>Required</sup> <a name="app_name" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.appName"></a>

```python
app_name: str
```

- *Type:* str

The name of the app the environment belongs to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#app_name Amplifygen3Environment#app_name}

---

##### `environment_name`<sup>Required</sup> <a name="environment_name" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.environmentName"></a>

```python
environment_name: str
```

- *Type:* str

The name of the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#environment_name Amplifygen3Environment#environment_name}

---

##### `environment_role_arn`<sup>Required</sup> <a name="environment_role_arn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.environmentRoleArn"></a>

```python
environment_role_arn: str
```

- *Type:* str

The ARN of the IAM role that the environment's compute assumes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#environment_role_arn Amplifygen3Environment#environment_role_arn}

---

##### `backend`<sup>Optional</sup> <a name="backend" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.backend"></a>

```python
backend: Amplifygen3EnvironmentBackend
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend">Amplifygen3EnvironmentBackend</a>

Backend settings for the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#backend Amplifygen3Environment#backend}

---

##### `environment_role_permission_mode`<sup>Optional</sup> <a name="environment_role_permission_mode" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.environmentRolePermissionMode"></a>

```python
environment_role_permission_mode: str
```

- *Type:* str

SCOPED limits the role with session policies; FULL assumes it with its full permissions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#environment_role_permission_mode Amplifygen3Environment#environment_role_permission_mode}

---

##### `environment_variables`<sup>Optional</sup> <a name="environment_variables" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.environmentVariables"></a>

```python
environment_variables: IResolvable | typing.List[Amplifygen3EnvironmentEnvironmentVariables]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables">Amplifygen3EnvironmentEnvironmentVariables</a>]

Environment variables for the environment. Changes take effect on the next deployment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#environment_variables Amplifygen3Environment#environment_variables}

---

##### `gradual_rollout_config`<sup>Optional</sup> <a name="gradual_rollout_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.gradualRolloutConfig"></a>

```python
gradual_rollout_config: Amplifygen3EnvironmentGradualRolloutConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig">Amplifygen3EnvironmentGradualRolloutConfig</a>

How deployments roll out to the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#gradual_rollout_config Amplifygen3Environment#gradual_rollout_config}

---

##### `network_config`<sup>Optional</sup> <a name="network_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.networkConfig"></a>

```python
network_config: Amplifygen3EnvironmentNetworkConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig">Amplifygen3EnvironmentNetworkConfig</a>

The network connectors that the environment's build and runtime compute use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#network_config Amplifygen3Environment#network_config}

---

##### `source_config`<sup>Optional</sup> <a name="source_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.sourceConfig"></a>

```python
source_config: Amplifygen3EnvironmentSourceConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig">Amplifygen3EnvironmentSourceConfig</a>

The source configuration of the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#source_config Amplifygen3Environment#source_config}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.tags"></a>

```python
tags: IResolvable | typing.List[Amplifygen3EnvironmentTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags">Amplifygen3EnvironmentTags</a>]

Tags to apply to the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#tags Amplifygen3Environment#tags}

---

##### `waf_log_configs`<sup>Optional</sup> <a name="waf_log_configs" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.wafLogConfigs"></a>

```python
waf_log_configs: IResolvable | typing.List[Amplifygen3EnvironmentWafLogConfigs]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs">Amplifygen3EnvironmentWafLogConfigs</a>]

WAF log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#waf_log_configs Amplifygen3Environment#waf_log_configs}

---

##### `web`<sup>Optional</sup> <a name="web" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.web"></a>

```python
web: Amplifygen3EnvironmentWeb
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb">Amplifygen3EnvironmentWeb</a>

Web hosting settings for the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#web Amplifygen3Environment#web}

---

### Amplifygen3EnvironmentEnvironmentVariables <a name="Amplifygen3EnvironmentEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables(
  comment: str = None,
  key: str = None,
  scope: str = None,
  type: str = None,
  value: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.comment">comment</a></code> | <code>str</code> | A comment about the environment variable. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.key">key</a></code> | <code>str</code> | The name of the environment variable. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.scope">scope</a></code> | <code>str</code> | Where the environment variable is available. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.type">type</a></code> | <code>str</code> | Whether the value is plaintext or sensitive. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.value">value</a></code> | <code>str</code> | The write-only value of the environment variable. |

---

##### `comment`<sup>Optional</sup> <a name="comment" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.comment"></a>

```python
comment: str
```

- *Type:* str

A comment about the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#comment Amplifygen3Environment#comment}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.key"></a>

```python
key: str
```

- *Type:* str

The name of the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#key Amplifygen3Environment#key}

---

##### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.scope"></a>

```python
scope: str
```

- *Type:* str

Where the environment variable is available.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#scope Amplifygen3Environment#scope}

---

##### `type`<sup>Optional</sup> <a name="type" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.type"></a>

```python
type: str
```

- *Type:* str

Whether the value is plaintext or sensitive.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#type Amplifygen3Environment#type}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.value"></a>

```python
value: str
```

- *Type:* str

The write-only value of the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#value Amplifygen3Environment#value}

---

### Amplifygen3EnvironmentGradualRolloutConfig <a name="Amplifygen3EnvironmentGradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig(
  preset_config: Amplifygen3EnvironmentGradualRolloutConfigPresetConfig = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig.property.presetConfig">preset_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig">Amplifygen3EnvironmentGradualRolloutConfigPresetConfig</a></code> | A preset gradual rollout strategy. |

---

##### `preset_config`<sup>Optional</sup> <a name="preset_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig.property.presetConfig"></a>

```python
preset_config: Amplifygen3EnvironmentGradualRolloutConfigPresetConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig">Amplifygen3EnvironmentGradualRolloutConfigPresetConfig</a>

A preset gradual rollout strategy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#preset_config Amplifygen3Environment#preset_config}

---

### Amplifygen3EnvironmentGradualRolloutConfigPresetConfig <a name="Amplifygen3EnvironmentGradualRolloutConfigPresetConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig(
  preset: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig.property.preset">preset</a></code> | <code>str</code> | The rollout preset. |

---

##### `preset`<sup>Optional</sup> <a name="preset" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig.property.preset"></a>

```python
preset: str
```

- *Type:* str

The rollout preset.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#preset Amplifygen3Environment#preset}

---

### Amplifygen3EnvironmentNetworkConfig <a name="Amplifygen3EnvironmentNetworkConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig(
  build_network_connector_arn: str = None,
  compute_network_connector_arn: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig.property.buildNetworkConnectorArn">build_network_connector_arn</a></code> | <code>str</code> | The ARN of the network connector that builds use. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig.property.computeNetworkConnectorArn">compute_network_connector_arn</a></code> | <code>str</code> | The ARN of the network connector that runtime compute uses. |

---

##### `build_network_connector_arn`<sup>Optional</sup> <a name="build_network_connector_arn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig.property.buildNetworkConnectorArn"></a>

```python
build_network_connector_arn: str
```

- *Type:* str

The ARN of the network connector that builds use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#build_network_connector_arn Amplifygen3Environment#build_network_connector_arn}

---

##### `compute_network_connector_arn`<sup>Optional</sup> <a name="compute_network_connector_arn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig.property.computeNetworkConnectorArn"></a>

```python
compute_network_connector_arn: str
```

- *Type:* str

The ARN of the network connector that runtime compute uses.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#compute_network_connector_arn Amplifygen3Environment#compute_network_connector_arn}

---

### Amplifygen3EnvironmentSourceConfig <a name="Amplifygen3EnvironmentSourceConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentSourceConfig(
  git_source: Amplifygen3EnvironmentSourceConfigGitSource = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig.property.gitSource">git_source</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource">Amplifygen3EnvironmentSourceConfigGitSource</a></code> | The Git branches the environment deploys from. |

---

##### `git_source`<sup>Optional</sup> <a name="git_source" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig.property.gitSource"></a>

```python
git_source: Amplifygen3EnvironmentSourceConfigGitSource
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource">Amplifygen3EnvironmentSourceConfigGitSource</a>

The Git branches the environment deploys from.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#git_source Amplifygen3Environment#git_source}

---

### Amplifygen3EnvironmentSourceConfigGitSource <a name="Amplifygen3EnvironmentSourceConfigGitSource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource(
  branch_match_patterns: typing.List[str] = None,
  deployment_trigger_events: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource.property.branchMatchPatterns">branch_match_patterns</a></code> | <code>typing.List[str]</code> | Patterns of the branches that the environment deploys. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource.property.deploymentTriggerEvents">deployment_trigger_events</a></code> | <code>typing.List[str]</code> | The Git events that start a deployment. |

---

##### `branch_match_patterns`<sup>Optional</sup> <a name="branch_match_patterns" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource.property.branchMatchPatterns"></a>

```python
branch_match_patterns: typing.List[str]
```

- *Type:* typing.List[str]

Patterns of the branches that the environment deploys.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#branch_match_patterns Amplifygen3Environment#branch_match_patterns}

---

##### `deployment_trigger_events`<sup>Optional</sup> <a name="deployment_trigger_events" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource.property.deploymentTriggerEvents"></a>

```python
deployment_trigger_events: typing.List[str]
```

- *Type:* typing.List[str]

The Git events that start a deployment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#deployment_trigger_events Amplifygen3Environment#deployment_trigger_events}

---

### Amplifygen3EnvironmentTags <a name="Amplifygen3EnvironmentTags" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentTags(
  key: str = None,
  value: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags.property.key">key</a></code> | <code>str</code> | The tag key. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags.property.value">value</a></code> | <code>str</code> | The tag value. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags.property.key"></a>

```python
key: str
```

- *Type:* str

The tag key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#key Amplifygen3Environment#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags.property.value"></a>

```python
value: str
```

- *Type:* str

The tag value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#value Amplifygen3Environment#value}

---

### Amplifygen3EnvironmentWafLogConfigs <a name="Amplifygen3EnvironmentWafLogConfigs" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs(
  cloudwatch_logs_config: Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig = None,
  s3_config: Amplifygen3EnvironmentWafLogConfigsS3Config = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs.property.cloudwatchLogsConfig">cloudwatch_logs_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig</a></code> | Delivery of WAF logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs.property.s3Config">s3_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config">Amplifygen3EnvironmentWafLogConfigsS3Config</a></code> | Delivery of WAF logs to Amazon S3. |

---

##### `cloudwatch_logs_config`<sup>Optional</sup> <a name="cloudwatch_logs_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs.property.cloudwatchLogsConfig"></a>

```python
cloudwatch_logs_config: Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig</a>

Delivery of WAF logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#cloudwatch_logs_config Amplifygen3Environment#cloudwatch_logs_config}

---

##### `s3_config`<sup>Optional</sup> <a name="s3_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs.property.s3Config"></a>

```python
s3_config: Amplifygen3EnvironmentWafLogConfigsS3Config
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config">Amplifygen3EnvironmentWafLogConfigsS3Config</a>

Delivery of WAF logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#s3_config Amplifygen3Environment#s3_config}

---

### Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig <a name="Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig(
  log_group_arn: str = None,
  sampling_rate: typing.Union[int, float] = None,
  scope: str = None,
  status: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.property.logGroupArn">log_group_arn</a></code> | <code>str</code> | The ARN of the log group that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.property.scope">scope</a></code> | <code>str</code> | Which requests to log. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.property.status">status</a></code> | <code>str</code> | Whether delivery is enabled. |

---

##### `log_group_arn`<sup>Optional</sup> <a name="log_group_arn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.property.logGroupArn"></a>

```python
log_group_arn: str
```

- *Type:* str

The ARN of the log group that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#log_group_arn Amplifygen3Environment#log_group_arn}

---

##### `sampling_rate`<sup>Optional</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#sampling_rate Amplifygen3Environment#sampling_rate}

---

##### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.property.scope"></a>

```python
scope: str
```

- *Type:* str

Which requests to log.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#scope Amplifygen3Environment#scope}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.property.status"></a>

```python
status: str
```

- *Type:* str

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

### Amplifygen3EnvironmentWafLogConfigsS3Config <a name="Amplifygen3EnvironmentWafLogConfigsS3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config(
  bucket_arn: str = None,
  sampling_rate: typing.Union[int, float] = None,
  scope: str = None,
  status: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.property.bucketArn">bucket_arn</a></code> | <code>str</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.property.scope">scope</a></code> | <code>str</code> | Which requests to log. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.property.status">status</a></code> | <code>str</code> | Whether delivery is enabled. |

---

##### `bucket_arn`<sup>Optional</sup> <a name="bucket_arn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.property.bucketArn"></a>

```python
bucket_arn: str
```

- *Type:* str

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#bucket_arn Amplifygen3Environment#bucket_arn}

---

##### `sampling_rate`<sup>Optional</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#sampling_rate Amplifygen3Environment#sampling_rate}

---

##### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.property.scope"></a>

```python
scope: str
```

- *Type:* str

Which requests to log.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#scope Amplifygen3Environment#scope}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.property.status"></a>

```python
status: str
```

- *Type:* str

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

### Amplifygen3EnvironmentWeb <a name="Amplifygen3EnvironmentWeb" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentWeb(
  access_log_config: Amplifygen3EnvironmentWebAccessLogConfig = None,
  environment_alias_config: Amplifygen3EnvironmentWebEnvironmentAliasConfig = None,
  skew_protection_config: Amplifygen3EnvironmentWebSkewProtectionConfig = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb.property.accessLogConfig">access_log_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig">Amplifygen3EnvironmentWebAccessLogConfig</a></code> | Access log delivery settings. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb.property.environmentAliasConfig">environment_alias_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig">Amplifygen3EnvironmentWebEnvironmentAliasConfig</a></code> | How the environment alias routes traffic. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb.property.skewProtectionConfig">skew_protection_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig">Amplifygen3EnvironmentWebSkewProtectionConfig</a></code> | Skew protection settings. |

---

##### `access_log_config`<sup>Optional</sup> <a name="access_log_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb.property.accessLogConfig"></a>

```python
access_log_config: Amplifygen3EnvironmentWebAccessLogConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig">Amplifygen3EnvironmentWebAccessLogConfig</a>

Access log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#access_log_config Amplifygen3Environment#access_log_config}

---

##### `environment_alias_config`<sup>Optional</sup> <a name="environment_alias_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb.property.environmentAliasConfig"></a>

```python
environment_alias_config: Amplifygen3EnvironmentWebEnvironmentAliasConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig">Amplifygen3EnvironmentWebEnvironmentAliasConfig</a>

How the environment alias routes traffic.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#environment_alias_config Amplifygen3Environment#environment_alias_config}

---

##### `skew_protection_config`<sup>Optional</sup> <a name="skew_protection_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb.property.skewProtectionConfig"></a>

```python
skew_protection_config: Amplifygen3EnvironmentWebSkewProtectionConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig">Amplifygen3EnvironmentWebSkewProtectionConfig</a>

Skew protection settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#skew_protection_config Amplifygen3Environment#skew_protection_config}

---

### Amplifygen3EnvironmentWebAccessLogConfig <a name="Amplifygen3EnvironmentWebAccessLogConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig(
  cloudwatch_logs_config: Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig = None,
  s3_config: Amplifygen3EnvironmentWebAccessLogConfigS3Config = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig.property.cloudwatchLogsConfig">cloudwatch_logs_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig</a></code> | Delivery of access logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig.property.s3Config">s3_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config">Amplifygen3EnvironmentWebAccessLogConfigS3Config</a></code> | Delivery of access logs to Amazon S3. |

---

##### `cloudwatch_logs_config`<sup>Optional</sup> <a name="cloudwatch_logs_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig.property.cloudwatchLogsConfig"></a>

```python
cloudwatch_logs_config: Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

Delivery of access logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#cloudwatch_logs_config Amplifygen3Environment#cloudwatch_logs_config}

---

##### `s3_config`<sup>Optional</sup> <a name="s3_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig.property.s3Config"></a>

```python
s3_config: Amplifygen3EnvironmentWebAccessLogConfigS3Config
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config">Amplifygen3EnvironmentWebAccessLogConfigS3Config</a>

Delivery of access logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#s3_config Amplifygen3Environment#s3_config}

---

### Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig <a name="Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig(
  sampling_rate: typing.Union[int, float] = None,
  status: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.status">status</a></code> | <code>str</code> | Whether delivery is enabled. |

---

##### `sampling_rate`<sup>Optional</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#sampling_rate Amplifygen3Environment#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.status"></a>

```python
status: str
```

- *Type:* str

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

### Amplifygen3EnvironmentWebAccessLogConfigS3Config <a name="Amplifygen3EnvironmentWebAccessLogConfigS3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config(
  bucket_arn: str = None,
  sampling_rate: typing.Union[int, float] = None,
  status: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config.property.bucketArn">bucket_arn</a></code> | <code>str</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config.property.status">status</a></code> | <code>str</code> | Whether delivery is enabled. |

---

##### `bucket_arn`<sup>Optional</sup> <a name="bucket_arn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config.property.bucketArn"></a>

```python
bucket_arn: str
```

- *Type:* str

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#bucket_arn Amplifygen3Environment#bucket_arn}

---

##### `sampling_rate`<sup>Optional</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#sampling_rate Amplifygen3Environment#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config.property.status"></a>

```python
status: str
```

- *Type:* str

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

### Amplifygen3EnvironmentWebEnvironmentAliasConfig <a name="Amplifygen3EnvironmentWebEnvironmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig(
  routing_mode: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig.property.routingMode">routing_mode</a></code> | <code>str</code> | The routing mode. |

---

##### `routing_mode`<sup>Optional</sup> <a name="routing_mode" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig.property.routingMode"></a>

```python
routing_mode: str
```

- *Type:* str

The routing mode.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#routing_mode Amplifygen3Environment#routing_mode}

---

### Amplifygen3EnvironmentWebSkewProtectionConfig <a name="Amplifygen3EnvironmentWebSkewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig(
  cookie_max_age_seconds: typing.Union[int, float] = None,
  status: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig.property.cookieMaxAgeSeconds">cookie_max_age_seconds</a></code> | <code>typing.Union[int, float]</code> | The maximum age of the skew protection cookie, in seconds. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig.property.status">status</a></code> | <code>str</code> | Whether skew protection is enabled. |

---

##### `cookie_max_age_seconds`<sup>Optional</sup> <a name="cookie_max_age_seconds" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig.property.cookieMaxAgeSeconds"></a>

```python
cookie_max_age_seconds: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The maximum age of the skew protection cookie, in seconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#cookie_max_age_seconds Amplifygen3Environment#cookie_max_age_seconds}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig.property.status"></a>

```python
status: str
```

- *Type:* str

Whether skew protection is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

## Classes <a name="Classes" id="Classes"></a>

### Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference <a name="Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resetSamplingRate">reset_sampling_rate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resetStatus">reset_status</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_sampling_rate` <a name="reset_sampling_rate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resetSamplingRate"></a>

```python
def reset_sampling_rate() -> None
```

##### `reset_status` <a name="reset_status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resetStatus"></a>

```python
def reset_status() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn">log_group_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.samplingRateInput">sampling_rate_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.statusInput">status_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `log_group_arn`<sup>Required</sup> <a name="log_group_arn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```python
log_group_arn: str
```

- *Type:* str

---

##### `sampling_rate_input`<sup>Optional</sup> <a name="sampling_rate_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.samplingRateInput"></a>

```python
sampling_rate_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `status_input`<sup>Optional</sup> <a name="status_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.statusInput"></a>

```python
status_input: str
```

- *Type:* str

---

##### `sampling_rate`<sup>Required</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a>

---


### Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference <a name="Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.putCloudwatchLogsConfig">put_cloudwatch_logs_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.putS3Config">put_s3_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resetCloudwatchLogsConfig">reset_cloudwatch_logs_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resetS3Config">reset_s3_config</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_cloudwatch_logs_config` <a name="put_cloudwatch_logs_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.putCloudwatchLogsConfig"></a>

```python
def put_cloudwatch_logs_config(
  sampling_rate: typing.Union[int, float] = None,
  status: str = None
) -> None
```

###### `sampling_rate`<sup>Optional</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.putCloudwatchLogsConfig.parameter.samplingRate"></a>

- *Type:* typing.Union[int, float]

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#sampling_rate Amplifygen3Environment#sampling_rate}

---

###### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.putCloudwatchLogsConfig.parameter.status"></a>

- *Type:* str

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

##### `put_s3_config` <a name="put_s3_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.putS3Config"></a>

```python
def put_s3_config(
  bucket_arn: str = None,
  sampling_rate: typing.Union[int, float] = None,
  status: str = None
) -> None
```

###### `bucket_arn`<sup>Optional</sup> <a name="bucket_arn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.putS3Config.parameter.bucketArn"></a>

- *Type:* str

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#bucket_arn Amplifygen3Environment#bucket_arn}

---

###### `sampling_rate`<sup>Optional</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.putS3Config.parameter.samplingRate"></a>

- *Type:* typing.Union[int, float]

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#sampling_rate Amplifygen3Environment#sampling_rate}

---

###### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.putS3Config.parameter.status"></a>

- *Type:* str

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

##### `reset_cloudwatch_logs_config` <a name="reset_cloudwatch_logs_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resetCloudwatchLogsConfig"></a>

```python
def reset_cloudwatch_logs_config() -> None
```

##### `reset_s3_config` <a name="reset_s3_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resetS3Config"></a>

```python
def reset_s3_config() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.cloudwatchLogsConfig">cloudwatch_logs_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference">Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.s3Config">s3_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference">Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.cloudwatchLogsConfigInput">cloudwatch_logs_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.s3ConfigInput">s3_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig">Amplifygen3EnvironmentBackendDatabaseLogConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `cloudwatch_logs_config`<sup>Required</sup> <a name="cloudwatch_logs_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.cloudwatchLogsConfig"></a>

```python
cloudwatch_logs_config: Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference">Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference</a>

---

##### `s3_config`<sup>Required</sup> <a name="s3_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.s3Config"></a>

```python
s3_config: Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference">Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference</a>

---

##### `cloudwatch_logs_config_input`<sup>Optional</sup> <a name="cloudwatch_logs_config_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.cloudwatchLogsConfigInput"></a>

```python
cloudwatch_logs_config_input: IResolvable | Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a>

---

##### `s3_config_input`<sup>Optional</sup> <a name="s3_config_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.s3ConfigInput"></a>

```python
s3_config_input: IResolvable | Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3EnvironmentBackendDatabaseLogConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig">Amplifygen3EnvironmentBackendDatabaseLogConfig</a>

---


### Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference <a name="Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resetBucketArn">reset_bucket_arn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resetSamplingRate">reset_sampling_rate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resetStatus">reset_status</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_bucket_arn` <a name="reset_bucket_arn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resetBucketArn"></a>

```python
def reset_bucket_arn() -> None
```

##### `reset_sampling_rate` <a name="reset_sampling_rate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resetSamplingRate"></a>

```python
def reset_sampling_rate() -> None
```

##### `reset_status` <a name="reset_status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resetStatus"></a>

```python
def reset_status() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.bucketArnInput">bucket_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.samplingRateInput">sampling_rate_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.statusInput">status_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.bucketArn">bucket_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `bucket_arn_input`<sup>Optional</sup> <a name="bucket_arn_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.bucketArnInput"></a>

```python
bucket_arn_input: str
```

- *Type:* str

---

##### `sampling_rate_input`<sup>Optional</sup> <a name="sampling_rate_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.samplingRateInput"></a>

```python
sampling_rate_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `status_input`<sup>Optional</sup> <a name="status_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.statusInput"></a>

```python
status_input: str
```

- *Type:* str

---

##### `bucket_arn`<sup>Required</sup> <a name="bucket_arn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.bucketArn"></a>

```python
bucket_arn: str
```

- *Type:* str

---

##### `sampling_rate`<sup>Required</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config</a>

---


### Amplifygen3EnvironmentBackendDatabaseOutputReference <a name="Amplifygen3EnvironmentBackendDatabaseOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.resetBackupRetentionDays">reset_backup_retention_days</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.resetMaxBackendCapacityUnits">reset_max_backend_capacity_units</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_backup_retention_days` <a name="reset_backup_retention_days" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.resetBackupRetentionDays"></a>

```python
def reset_backup_retention_days() -> None
```

##### `reset_max_backend_capacity_units` <a name="reset_max_backend_capacity_units" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.resetMaxBackendCapacityUnits"></a>

```python
def reset_max_backend_capacity_units() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.backupRetentionDaysInput">backup_retention_days_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnitsInput">max_backend_capacity_units_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.backupRetentionDays">backup_retention_days</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnits">max_backend_capacity_units</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase">Amplifygen3EnvironmentBackendDatabase</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `backup_retention_days_input`<sup>Optional</sup> <a name="backup_retention_days_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.backupRetentionDaysInput"></a>

```python
backup_retention_days_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `max_backend_capacity_units_input`<sup>Optional</sup> <a name="max_backend_capacity_units_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnitsInput"></a>

```python
max_backend_capacity_units_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `backup_retention_days`<sup>Required</sup> <a name="backup_retention_days" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.backupRetentionDays"></a>

```python
backup_retention_days: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `max_backend_capacity_units`<sup>Required</sup> <a name="max_backend_capacity_units" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnits"></a>

```python
max_backend_capacity_units: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3EnvironmentBackendDatabase
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase">Amplifygen3EnvironmentBackendDatabase</a>

---


### Amplifygen3EnvironmentBackendOutputReference <a name="Amplifygen3EnvironmentBackendOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.putDatabase">put_database</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.putDatabaseLogConfig">put_database_log_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resetAuth">reset_auth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resetDatabase">reset_database</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resetDatabaseLogConfig">reset_database_log_config</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_database` <a name="put_database" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.putDatabase"></a>

```python
def put_database(
  backup_retention_days: typing.Union[int, float] = None,
  max_backend_capacity_units: typing.Union[int, float] = None
) -> None
```

###### `backup_retention_days`<sup>Optional</sup> <a name="backup_retention_days" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.putDatabase.parameter.backupRetentionDays"></a>

- *Type:* typing.Union[int, float]

The number of days to keep database backups.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#backup_retention_days Amplifygen3Environment#backup_retention_days}

---

###### `max_backend_capacity_units`<sup>Optional</sup> <a name="max_backend_capacity_units" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.putDatabase.parameter.maxBackendCapacityUnits"></a>

- *Type:* typing.Union[int, float]

The maximum backend capacity units.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#max_backend_capacity_units Amplifygen3Environment#max_backend_capacity_units}

---

##### `put_database_log_config` <a name="put_database_log_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.putDatabaseLogConfig"></a>

```python
def put_database_log_config(
  cloudwatch_logs_config: Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig = None,
  s3_config: Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config = None
) -> None
```

###### `cloudwatch_logs_config`<sup>Optional</sup> <a name="cloudwatch_logs_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.putDatabaseLogConfig.parameter.cloudwatchLogsConfig"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a>

Delivery of database logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#cloudwatch_logs_config Amplifygen3Environment#cloudwatch_logs_config}

---

###### `s3_config`<sup>Optional</sup> <a name="s3_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.putDatabaseLogConfig.parameter.s3Config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config</a>

Delivery of database logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#s3_config Amplifygen3Environment#s3_config}

---

##### `reset_auth` <a name="reset_auth" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resetAuth"></a>

```python
def reset_auth() -> None
```

##### `reset_database` <a name="reset_database" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resetDatabase"></a>

```python
def reset_database() -> None
```

##### `reset_database_log_config` <a name="reset_database_log_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resetDatabaseLogConfig"></a>

```python
def reset_database_log_config() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.database">database</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference">Amplifygen3EnvironmentBackendDatabaseOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.databaseLogConfig">database_log_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference">Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.authInput">auth_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.databaseInput">database_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase">Amplifygen3EnvironmentBackendDatabase</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.databaseLogConfigInput">database_log_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig">Amplifygen3EnvironmentBackendDatabaseLogConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.auth">auth</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend">Amplifygen3EnvironmentBackend</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `database`<sup>Required</sup> <a name="database" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.database"></a>

```python
database: Amplifygen3EnvironmentBackendDatabaseOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference">Amplifygen3EnvironmentBackendDatabaseOutputReference</a>

---

##### `database_log_config`<sup>Required</sup> <a name="database_log_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.databaseLogConfig"></a>

```python
database_log_config: Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference">Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference</a>

---

##### `auth_input`<sup>Optional</sup> <a name="auth_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.authInput"></a>

```python
auth_input: str
```

- *Type:* str

---

##### `database_input`<sup>Optional</sup> <a name="database_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.databaseInput"></a>

```python
database_input: IResolvable | Amplifygen3EnvironmentBackendDatabase
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase">Amplifygen3EnvironmentBackendDatabase</a>

---

##### `database_log_config_input`<sup>Optional</sup> <a name="database_log_config_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.databaseLogConfigInput"></a>

```python
database_log_config_input: IResolvable | Amplifygen3EnvironmentBackendDatabaseLogConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig">Amplifygen3EnvironmentBackendDatabaseLogConfig</a>

---

##### `auth`<sup>Required</sup> <a name="auth" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.auth"></a>

```python
auth: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3EnvironmentBackend
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend">Amplifygen3EnvironmentBackend</a>

---


### Amplifygen3EnvironmentEnvironmentVariablesList <a name="Amplifygen3EnvironmentEnvironmentVariablesList" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> Amplifygen3EnvironmentEnvironmentVariablesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables">Amplifygen3EnvironmentEnvironmentVariables</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[Amplifygen3EnvironmentEnvironmentVariables]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables">Amplifygen3EnvironmentEnvironmentVariables</a>]

---


### Amplifygen3EnvironmentEnvironmentVariablesOutputReference <a name="Amplifygen3EnvironmentEnvironmentVariablesOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetComment">reset_comment</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetKey">reset_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetScope">reset_scope</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetType">reset_type</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetValue">reset_value</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_comment` <a name="reset_comment" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetComment"></a>

```python
def reset_comment() -> None
```

##### `reset_key` <a name="reset_key" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetKey"></a>

```python
def reset_key() -> None
```

##### `reset_scope` <a name="reset_scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetScope"></a>

```python
def reset_scope() -> None
```

##### `reset_type` <a name="reset_type" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetType"></a>

```python
def reset_type() -> None
```

##### `reset_value` <a name="reset_value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetValue"></a>

```python
def reset_value() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.commentInput">comment_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.keyInput">key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.scopeInput">scope_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.typeInput">type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.valueInput">value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.comment">comment</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.scope">scope</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.type">type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables">Amplifygen3EnvironmentEnvironmentVariables</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `comment_input`<sup>Optional</sup> <a name="comment_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.commentInput"></a>

```python
comment_input: str
```

- *Type:* str

---

##### `key_input`<sup>Optional</sup> <a name="key_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.keyInput"></a>

```python
key_input: str
```

- *Type:* str

---

##### `scope_input`<sup>Optional</sup> <a name="scope_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.scopeInput"></a>

```python
scope_input: str
```

- *Type:* str

---

##### `type_input`<sup>Optional</sup> <a name="type_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.typeInput"></a>

```python
type_input: str
```

- *Type:* str

---

##### `value_input`<sup>Optional</sup> <a name="value_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.valueInput"></a>

```python
value_input: str
```

- *Type:* str

---

##### `comment`<sup>Required</sup> <a name="comment" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.comment"></a>

```python
comment: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.scope"></a>

```python
scope: str
```

- *Type:* str

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.type"></a>

```python
type: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3EnvironmentEnvironmentVariables
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables">Amplifygen3EnvironmentEnvironmentVariables</a>

---


### Amplifygen3EnvironmentGradualRolloutConfigOutputReference <a name="Amplifygen3EnvironmentGradualRolloutConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.putPresetConfig">put_preset_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.resetPresetConfig">reset_preset_config</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_preset_config` <a name="put_preset_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.putPresetConfig"></a>

```python
def put_preset_config(
  preset: str = None
) -> None
```

###### `preset`<sup>Optional</sup> <a name="preset" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.putPresetConfig.parameter.preset"></a>

- *Type:* str

The rollout preset.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#preset Amplifygen3Environment#preset}

---

##### `reset_preset_config` <a name="reset_preset_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.resetPresetConfig"></a>

```python
def reset_preset_config() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.presetConfig">preset_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference">Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.presetConfigInput">preset_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig">Amplifygen3EnvironmentGradualRolloutConfigPresetConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig">Amplifygen3EnvironmentGradualRolloutConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `preset_config`<sup>Required</sup> <a name="preset_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.presetConfig"></a>

```python
preset_config: Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference">Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference</a>

---

##### `preset_config_input`<sup>Optional</sup> <a name="preset_config_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.presetConfigInput"></a>

```python
preset_config_input: IResolvable | Amplifygen3EnvironmentGradualRolloutConfigPresetConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig">Amplifygen3EnvironmentGradualRolloutConfigPresetConfig</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3EnvironmentGradualRolloutConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig">Amplifygen3EnvironmentGradualRolloutConfig</a>

---


### Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference <a name="Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.resetPreset">reset_preset</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_preset` <a name="reset_preset" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.resetPreset"></a>

```python
def reset_preset() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.presetInput">preset_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.preset">preset</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig">Amplifygen3EnvironmentGradualRolloutConfigPresetConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `preset_input`<sup>Optional</sup> <a name="preset_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.presetInput"></a>

```python
preset_input: str
```

- *Type:* str

---

##### `preset`<sup>Required</sup> <a name="preset" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.preset"></a>

```python
preset: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3EnvironmentGradualRolloutConfigPresetConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig">Amplifygen3EnvironmentGradualRolloutConfigPresetConfig</a>

---


### Amplifygen3EnvironmentNetworkConfigOutputReference <a name="Amplifygen3EnvironmentNetworkConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.resetBuildNetworkConnectorArn">reset_build_network_connector_arn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.resetComputeNetworkConnectorArn">reset_compute_network_connector_arn</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_build_network_connector_arn` <a name="reset_build_network_connector_arn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.resetBuildNetworkConnectorArn"></a>

```python
def reset_build_network_connector_arn() -> None
```

##### `reset_compute_network_connector_arn` <a name="reset_compute_network_connector_arn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.resetComputeNetworkConnectorArn"></a>

```python
def reset_compute_network_connector_arn() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArnInput">build_network_connector_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArnInput">compute_network_connector_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArn">build_network_connector_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArn">compute_network_connector_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig">Amplifygen3EnvironmentNetworkConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `build_network_connector_arn_input`<sup>Optional</sup> <a name="build_network_connector_arn_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArnInput"></a>

```python
build_network_connector_arn_input: str
```

- *Type:* str

---

##### `compute_network_connector_arn_input`<sup>Optional</sup> <a name="compute_network_connector_arn_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArnInput"></a>

```python
compute_network_connector_arn_input: str
```

- *Type:* str

---

##### `build_network_connector_arn`<sup>Required</sup> <a name="build_network_connector_arn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArn"></a>

```python
build_network_connector_arn: str
```

- *Type:* str

---

##### `compute_network_connector_arn`<sup>Required</sup> <a name="compute_network_connector_arn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArn"></a>

```python
compute_network_connector_arn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3EnvironmentNetworkConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig">Amplifygen3EnvironmentNetworkConfig</a>

---


### Amplifygen3EnvironmentSourceConfigGitSourceOutputReference <a name="Amplifygen3EnvironmentSourceConfigGitSourceOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.resetBranchMatchPatterns">reset_branch_match_patterns</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.resetDeploymentTriggerEvents">reset_deployment_trigger_events</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_branch_match_patterns` <a name="reset_branch_match_patterns" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.resetBranchMatchPatterns"></a>

```python
def reset_branch_match_patterns() -> None
```

##### `reset_deployment_trigger_events` <a name="reset_deployment_trigger_events" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.resetDeploymentTriggerEvents"></a>

```python
def reset_deployment_trigger_events() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatternsInput">branch_match_patterns_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEventsInput">deployment_trigger_events_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatterns">branch_match_patterns</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEvents">deployment_trigger_events</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource">Amplifygen3EnvironmentSourceConfigGitSource</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `branch_match_patterns_input`<sup>Optional</sup> <a name="branch_match_patterns_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatternsInput"></a>

```python
branch_match_patterns_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `deployment_trigger_events_input`<sup>Optional</sup> <a name="deployment_trigger_events_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEventsInput"></a>

```python
deployment_trigger_events_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `branch_match_patterns`<sup>Required</sup> <a name="branch_match_patterns" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatterns"></a>

```python
branch_match_patterns: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `deployment_trigger_events`<sup>Required</sup> <a name="deployment_trigger_events" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEvents"></a>

```python
deployment_trigger_events: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3EnvironmentSourceConfigGitSource
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource">Amplifygen3EnvironmentSourceConfigGitSource</a>

---


### Amplifygen3EnvironmentSourceConfigOutputReference <a name="Amplifygen3EnvironmentSourceConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.putGitSource">put_git_source</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.resetGitSource">reset_git_source</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_git_source` <a name="put_git_source" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.putGitSource"></a>

```python
def put_git_source(
  branch_match_patterns: typing.List[str] = None,
  deployment_trigger_events: typing.List[str] = None
) -> None
```

###### `branch_match_patterns`<sup>Optional</sup> <a name="branch_match_patterns" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.putGitSource.parameter.branchMatchPatterns"></a>

- *Type:* typing.List[str]

Patterns of the branches that the environment deploys.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#branch_match_patterns Amplifygen3Environment#branch_match_patterns}

---

###### `deployment_trigger_events`<sup>Optional</sup> <a name="deployment_trigger_events" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.putGitSource.parameter.deploymentTriggerEvents"></a>

- *Type:* typing.List[str]

The Git events that start a deployment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#deployment_trigger_events Amplifygen3Environment#deployment_trigger_events}

---

##### `reset_git_source` <a name="reset_git_source" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.resetGitSource"></a>

```python
def reset_git_source() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.gitSource">git_source</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference">Amplifygen3EnvironmentSourceConfigGitSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.gitSourceInput">git_source_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource">Amplifygen3EnvironmentSourceConfigGitSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig">Amplifygen3EnvironmentSourceConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `git_source`<sup>Required</sup> <a name="git_source" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.gitSource"></a>

```python
git_source: Amplifygen3EnvironmentSourceConfigGitSourceOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference">Amplifygen3EnvironmentSourceConfigGitSourceOutputReference</a>

---

##### `git_source_input`<sup>Optional</sup> <a name="git_source_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.gitSourceInput"></a>

```python
git_source_input: IResolvable | Amplifygen3EnvironmentSourceConfigGitSource
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource">Amplifygen3EnvironmentSourceConfigGitSource</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3EnvironmentSourceConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig">Amplifygen3EnvironmentSourceConfig</a>

---


### Amplifygen3EnvironmentTagsList <a name="Amplifygen3EnvironmentTagsList" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentTagsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> Amplifygen3EnvironmentTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags">Amplifygen3EnvironmentTags</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[Amplifygen3EnvironmentTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags">Amplifygen3EnvironmentTags</a>]

---


### Amplifygen3EnvironmentTagsOutputReference <a name="Amplifygen3EnvironmentTagsOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.resetKey">reset_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.resetValue">reset_value</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_key` <a name="reset_key" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.resetKey"></a>

```python
def reset_key() -> None
```

##### `reset_value` <a name="reset_value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.resetValue"></a>

```python
def reset_value() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.keyInput">key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.valueInput">value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags">Amplifygen3EnvironmentTags</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `key_input`<sup>Optional</sup> <a name="key_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.keyInput"></a>

```python
key_input: str
```

- *Type:* str

---

##### `value_input`<sup>Optional</sup> <a name="value_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.valueInput"></a>

```python
value_input: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3EnvironmentTags
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags">Amplifygen3EnvironmentTags</a>

---


### Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference <a name="Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetLogGroupArn">reset_log_group_arn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetSamplingRate">reset_sampling_rate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetScope">reset_scope</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetStatus">reset_status</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_log_group_arn` <a name="reset_log_group_arn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetLogGroupArn"></a>

```python
def reset_log_group_arn() -> None
```

##### `reset_sampling_rate` <a name="reset_sampling_rate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetSamplingRate"></a>

```python
def reset_sampling_rate() -> None
```

##### `reset_scope` <a name="reset_scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetScope"></a>

```python
def reset_scope() -> None
```

##### `reset_status` <a name="reset_status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetStatus"></a>

```python
def reset_status() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArnInput">log_group_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRateInput">sampling_rate_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scopeInput">scope_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.statusInput">status_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArn">log_group_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scope">scope</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `log_group_arn_input`<sup>Optional</sup> <a name="log_group_arn_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArnInput"></a>

```python
log_group_arn_input: str
```

- *Type:* str

---

##### `sampling_rate_input`<sup>Optional</sup> <a name="sampling_rate_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRateInput"></a>

```python
sampling_rate_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `scope_input`<sup>Optional</sup> <a name="scope_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scopeInput"></a>

```python
scope_input: str
```

- *Type:* str

---

##### `status_input`<sup>Optional</sup> <a name="status_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.statusInput"></a>

```python
status_input: str
```

- *Type:* str

---

##### `log_group_arn`<sup>Required</sup> <a name="log_group_arn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```python
log_group_arn: str
```

- *Type:* str

---

##### `sampling_rate`<sup>Required</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scope"></a>

```python
scope: str
```

- *Type:* str

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig</a>

---


### Amplifygen3EnvironmentWafLogConfigsList <a name="Amplifygen3EnvironmentWafLogConfigsList" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> Amplifygen3EnvironmentWafLogConfigsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs">Amplifygen3EnvironmentWafLogConfigs</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[Amplifygen3EnvironmentWafLogConfigs]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs">Amplifygen3EnvironmentWafLogConfigs</a>]

---


### Amplifygen3EnvironmentWafLogConfigsOutputReference <a name="Amplifygen3EnvironmentWafLogConfigsOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.putCloudwatchLogsConfig">put_cloudwatch_logs_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.putS3Config">put_s3_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.resetCloudwatchLogsConfig">reset_cloudwatch_logs_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.resetS3Config">reset_s3_config</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_cloudwatch_logs_config` <a name="put_cloudwatch_logs_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.putCloudwatchLogsConfig"></a>

```python
def put_cloudwatch_logs_config(
  log_group_arn: str = None,
  sampling_rate: typing.Union[int, float] = None,
  scope: str = None,
  status: str = None
) -> None
```

###### `log_group_arn`<sup>Optional</sup> <a name="log_group_arn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.putCloudwatchLogsConfig.parameter.logGroupArn"></a>

- *Type:* str

The ARN of the log group that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#log_group_arn Amplifygen3Environment#log_group_arn}

---

###### `sampling_rate`<sup>Optional</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.putCloudwatchLogsConfig.parameter.samplingRate"></a>

- *Type:* typing.Union[int, float]

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#sampling_rate Amplifygen3Environment#sampling_rate}

---

###### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.putCloudwatchLogsConfig.parameter.scope"></a>

- *Type:* str

Which requests to log.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#scope Amplifygen3Environment#scope}

---

###### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.putCloudwatchLogsConfig.parameter.status"></a>

- *Type:* str

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

##### `put_s3_config` <a name="put_s3_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.putS3Config"></a>

```python
def put_s3_config(
  bucket_arn: str = None,
  sampling_rate: typing.Union[int, float] = None,
  scope: str = None,
  status: str = None
) -> None
```

###### `bucket_arn`<sup>Optional</sup> <a name="bucket_arn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.putS3Config.parameter.bucketArn"></a>

- *Type:* str

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#bucket_arn Amplifygen3Environment#bucket_arn}

---

###### `sampling_rate`<sup>Optional</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.putS3Config.parameter.samplingRate"></a>

- *Type:* typing.Union[int, float]

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#sampling_rate Amplifygen3Environment#sampling_rate}

---

###### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.putS3Config.parameter.scope"></a>

- *Type:* str

Which requests to log.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#scope Amplifygen3Environment#scope}

---

###### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.putS3Config.parameter.status"></a>

- *Type:* str

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

##### `reset_cloudwatch_logs_config` <a name="reset_cloudwatch_logs_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.resetCloudwatchLogsConfig"></a>

```python
def reset_cloudwatch_logs_config() -> None
```

##### `reset_s3_config` <a name="reset_s3_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.resetS3Config"></a>

```python
def reset_s3_config() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfig">cloudwatch_logs_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference">Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.s3Config">s3_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference">Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfigInput">cloudwatch_logs_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.s3ConfigInput">s3_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config">Amplifygen3EnvironmentWafLogConfigsS3Config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs">Amplifygen3EnvironmentWafLogConfigs</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `cloudwatch_logs_config`<sup>Required</sup> <a name="cloudwatch_logs_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfig"></a>

```python
cloudwatch_logs_config: Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference">Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference</a>

---

##### `s3_config`<sup>Required</sup> <a name="s3_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.s3Config"></a>

```python
s3_config: Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference">Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference</a>

---

##### `cloudwatch_logs_config_input`<sup>Optional</sup> <a name="cloudwatch_logs_config_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfigInput"></a>

```python
cloudwatch_logs_config_input: IResolvable | Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig</a>

---

##### `s3_config_input`<sup>Optional</sup> <a name="s3_config_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.s3ConfigInput"></a>

```python
s3_config_input: IResolvable | Amplifygen3EnvironmentWafLogConfigsS3Config
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config">Amplifygen3EnvironmentWafLogConfigsS3Config</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3EnvironmentWafLogConfigs
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs">Amplifygen3EnvironmentWafLogConfigs</a>

---


### Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference <a name="Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resetBucketArn">reset_bucket_arn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resetSamplingRate">reset_sampling_rate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resetScope">reset_scope</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resetStatus">reset_status</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_bucket_arn` <a name="reset_bucket_arn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resetBucketArn"></a>

```python
def reset_bucket_arn() -> None
```

##### `reset_sampling_rate` <a name="reset_sampling_rate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resetSamplingRate"></a>

```python
def reset_sampling_rate() -> None
```

##### `reset_scope` <a name="reset_scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resetScope"></a>

```python
def reset_scope() -> None
```

##### `reset_status` <a name="reset_status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resetStatus"></a>

```python
def reset_status() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArnInput">bucket_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRateInput">sampling_rate_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.scopeInput">scope_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.statusInput">status_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArn">bucket_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.scope">scope</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config">Amplifygen3EnvironmentWafLogConfigsS3Config</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `bucket_arn_input`<sup>Optional</sup> <a name="bucket_arn_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArnInput"></a>

```python
bucket_arn_input: str
```

- *Type:* str

---

##### `sampling_rate_input`<sup>Optional</sup> <a name="sampling_rate_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRateInput"></a>

```python
sampling_rate_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `scope_input`<sup>Optional</sup> <a name="scope_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.scopeInput"></a>

```python
scope_input: str
```

- *Type:* str

---

##### `status_input`<sup>Optional</sup> <a name="status_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.statusInput"></a>

```python
status_input: str
```

- *Type:* str

---

##### `bucket_arn`<sup>Required</sup> <a name="bucket_arn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArn"></a>

```python
bucket_arn: str
```

- *Type:* str

---

##### `sampling_rate`<sup>Required</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.scope"></a>

```python
scope: str
```

- *Type:* str

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3EnvironmentWafLogConfigsS3Config
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config">Amplifygen3EnvironmentWafLogConfigsS3Config</a>

---


### Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference <a name="Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resetSamplingRate">reset_sampling_rate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resetStatus">reset_status</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_sampling_rate` <a name="reset_sampling_rate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resetSamplingRate"></a>

```python
def reset_sampling_rate() -> None
```

##### `reset_status` <a name="reset_status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resetStatus"></a>

```python
def reset_status() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn">log_group_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRateInput">sampling_rate_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.statusInput">status_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `log_group_arn`<sup>Required</sup> <a name="log_group_arn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```python
log_group_arn: str
```

- *Type:* str

---

##### `sampling_rate_input`<sup>Optional</sup> <a name="sampling_rate_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRateInput"></a>

```python
sampling_rate_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `status_input`<sup>Optional</sup> <a name="status_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.statusInput"></a>

```python
status_input: str
```

- *Type:* str

---

##### `sampling_rate`<sup>Required</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

---


### Amplifygen3EnvironmentWebAccessLogConfigOutputReference <a name="Amplifygen3EnvironmentWebAccessLogConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.putCloudwatchLogsConfig">put_cloudwatch_logs_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.putS3Config">put_s3_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.resetCloudwatchLogsConfig">reset_cloudwatch_logs_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.resetS3Config">reset_s3_config</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_cloudwatch_logs_config` <a name="put_cloudwatch_logs_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.putCloudwatchLogsConfig"></a>

```python
def put_cloudwatch_logs_config(
  sampling_rate: typing.Union[int, float] = None,
  status: str = None
) -> None
```

###### `sampling_rate`<sup>Optional</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.putCloudwatchLogsConfig.parameter.samplingRate"></a>

- *Type:* typing.Union[int, float]

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#sampling_rate Amplifygen3Environment#sampling_rate}

---

###### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.putCloudwatchLogsConfig.parameter.status"></a>

- *Type:* str

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

##### `put_s3_config` <a name="put_s3_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.putS3Config"></a>

```python
def put_s3_config(
  bucket_arn: str = None,
  sampling_rate: typing.Union[int, float] = None,
  status: str = None
) -> None
```

###### `bucket_arn`<sup>Optional</sup> <a name="bucket_arn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.putS3Config.parameter.bucketArn"></a>

- *Type:* str

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#bucket_arn Amplifygen3Environment#bucket_arn}

---

###### `sampling_rate`<sup>Optional</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.putS3Config.parameter.samplingRate"></a>

- *Type:* typing.Union[int, float]

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#sampling_rate Amplifygen3Environment#sampling_rate}

---

###### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.putS3Config.parameter.status"></a>

- *Type:* str

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

##### `reset_cloudwatch_logs_config` <a name="reset_cloudwatch_logs_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.resetCloudwatchLogsConfig"></a>

```python
def reset_cloudwatch_logs_config() -> None
```

##### `reset_s3_config` <a name="reset_s3_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.resetS3Config"></a>

```python
def reset_s3_config() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfig">cloudwatch_logs_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference">Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.s3Config">s3_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference">Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfigInput">cloudwatch_logs_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.s3ConfigInput">s3_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config">Amplifygen3EnvironmentWebAccessLogConfigS3Config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig">Amplifygen3EnvironmentWebAccessLogConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `cloudwatch_logs_config`<sup>Required</sup> <a name="cloudwatch_logs_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfig"></a>

```python
cloudwatch_logs_config: Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference">Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference</a>

---

##### `s3_config`<sup>Required</sup> <a name="s3_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.s3Config"></a>

```python
s3_config: Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference">Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference</a>

---

##### `cloudwatch_logs_config_input`<sup>Optional</sup> <a name="cloudwatch_logs_config_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfigInput"></a>

```python
cloudwatch_logs_config_input: IResolvable | Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

---

##### `s3_config_input`<sup>Optional</sup> <a name="s3_config_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.s3ConfigInput"></a>

```python
s3_config_input: IResolvable | Amplifygen3EnvironmentWebAccessLogConfigS3Config
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config">Amplifygen3EnvironmentWebAccessLogConfigS3Config</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3EnvironmentWebAccessLogConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig">Amplifygen3EnvironmentWebAccessLogConfig</a>

---


### Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference <a name="Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resetBucketArn">reset_bucket_arn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resetSamplingRate">reset_sampling_rate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resetStatus">reset_status</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_bucket_arn` <a name="reset_bucket_arn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resetBucketArn"></a>

```python
def reset_bucket_arn() -> None
```

##### `reset_sampling_rate` <a name="reset_sampling_rate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resetSamplingRate"></a>

```python
def reset_sampling_rate() -> None
```

##### `reset_status` <a name="reset_status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resetStatus"></a>

```python
def reset_status() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArnInput">bucket_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRateInput">sampling_rate_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.statusInput">status_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArn">bucket_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRate">sampling_rate</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config">Amplifygen3EnvironmentWebAccessLogConfigS3Config</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `bucket_arn_input`<sup>Optional</sup> <a name="bucket_arn_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArnInput"></a>

```python
bucket_arn_input: str
```

- *Type:* str

---

##### `sampling_rate_input`<sup>Optional</sup> <a name="sampling_rate_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRateInput"></a>

```python
sampling_rate_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `status_input`<sup>Optional</sup> <a name="status_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.statusInput"></a>

```python
status_input: str
```

- *Type:* str

---

##### `bucket_arn`<sup>Required</sup> <a name="bucket_arn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArn"></a>

```python
bucket_arn: str
```

- *Type:* str

---

##### `sampling_rate`<sup>Required</sup> <a name="sampling_rate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRate"></a>

```python
sampling_rate: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3EnvironmentWebAccessLogConfigS3Config
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config">Amplifygen3EnvironmentWebAccessLogConfigS3Config</a>

---


### Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference <a name="Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.resetRoutingMode">reset_routing_mode</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_routing_mode` <a name="reset_routing_mode" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.resetRoutingMode"></a>

```python
def reset_routing_mode() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.routingModeInput">routing_mode_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.routingMode">routing_mode</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig">Amplifygen3EnvironmentWebEnvironmentAliasConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `routing_mode_input`<sup>Optional</sup> <a name="routing_mode_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.routingModeInput"></a>

```python
routing_mode_input: str
```

- *Type:* str

---

##### `routing_mode`<sup>Required</sup> <a name="routing_mode" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.routingMode"></a>

```python
routing_mode: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3EnvironmentWebEnvironmentAliasConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig">Amplifygen3EnvironmentWebEnvironmentAliasConfig</a>

---


### Amplifygen3EnvironmentWebOutputReference <a name="Amplifygen3EnvironmentWebOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putAccessLogConfig">put_access_log_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putEnvironmentAliasConfig">put_environment_alias_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putSkewProtectionConfig">put_skew_protection_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resetAccessLogConfig">reset_access_log_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resetEnvironmentAliasConfig">reset_environment_alias_config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resetSkewProtectionConfig">reset_skew_protection_config</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_access_log_config` <a name="put_access_log_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putAccessLogConfig"></a>

```python
def put_access_log_config(
  cloudwatch_logs_config: Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig = None,
  s3_config: Amplifygen3EnvironmentWebAccessLogConfigS3Config = None
) -> None
```

###### `cloudwatch_logs_config`<sup>Optional</sup> <a name="cloudwatch_logs_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putAccessLogConfig.parameter.cloudwatchLogsConfig"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

Delivery of access logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#cloudwatch_logs_config Amplifygen3Environment#cloudwatch_logs_config}

---

###### `s3_config`<sup>Optional</sup> <a name="s3_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putAccessLogConfig.parameter.s3Config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config">Amplifygen3EnvironmentWebAccessLogConfigS3Config</a>

Delivery of access logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#s3_config Amplifygen3Environment#s3_config}

---

##### `put_environment_alias_config` <a name="put_environment_alias_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putEnvironmentAliasConfig"></a>

```python
def put_environment_alias_config(
  routing_mode: str = None
) -> None
```

###### `routing_mode`<sup>Optional</sup> <a name="routing_mode" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putEnvironmentAliasConfig.parameter.routingMode"></a>

- *Type:* str

The routing mode.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#routing_mode Amplifygen3Environment#routing_mode}

---

##### `put_skew_protection_config` <a name="put_skew_protection_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putSkewProtectionConfig"></a>

```python
def put_skew_protection_config(
  cookie_max_age_seconds: typing.Union[int, float] = None,
  status: str = None
) -> None
```

###### `cookie_max_age_seconds`<sup>Optional</sup> <a name="cookie_max_age_seconds" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putSkewProtectionConfig.parameter.cookieMaxAgeSeconds"></a>

- *Type:* typing.Union[int, float]

The maximum age of the skew protection cookie, in seconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#cookie_max_age_seconds Amplifygen3Environment#cookie_max_age_seconds}

---

###### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putSkewProtectionConfig.parameter.status"></a>

- *Type:* str

Whether skew protection is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

##### `reset_access_log_config` <a name="reset_access_log_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resetAccessLogConfig"></a>

```python
def reset_access_log_config() -> None
```

##### `reset_environment_alias_config` <a name="reset_environment_alias_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resetEnvironmentAliasConfig"></a>

```python
def reset_environment_alias_config() -> None
```

##### `reset_skew_protection_config` <a name="reset_skew_protection_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resetSkewProtectionConfig"></a>

```python
def reset_skew_protection_config() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.accessLogConfig">access_log_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference">Amplifygen3EnvironmentWebAccessLogConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.environmentAliasConfig">environment_alias_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference">Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.skewProtectionConfig">skew_protection_config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference">Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.accessLogConfigInput">access_log_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig">Amplifygen3EnvironmentWebAccessLogConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.environmentAliasConfigInput">environment_alias_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig">Amplifygen3EnvironmentWebEnvironmentAliasConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.skewProtectionConfigInput">skew_protection_config_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig">Amplifygen3EnvironmentWebSkewProtectionConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb">Amplifygen3EnvironmentWeb</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `access_log_config`<sup>Required</sup> <a name="access_log_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.accessLogConfig"></a>

```python
access_log_config: Amplifygen3EnvironmentWebAccessLogConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference">Amplifygen3EnvironmentWebAccessLogConfigOutputReference</a>

---

##### `environment_alias_config`<sup>Required</sup> <a name="environment_alias_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.environmentAliasConfig"></a>

```python
environment_alias_config: Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference">Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference</a>

---

##### `skew_protection_config`<sup>Required</sup> <a name="skew_protection_config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.skewProtectionConfig"></a>

```python
skew_protection_config: Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference">Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference</a>

---

##### `access_log_config_input`<sup>Optional</sup> <a name="access_log_config_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.accessLogConfigInput"></a>

```python
access_log_config_input: IResolvable | Amplifygen3EnvironmentWebAccessLogConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig">Amplifygen3EnvironmentWebAccessLogConfig</a>

---

##### `environment_alias_config_input`<sup>Optional</sup> <a name="environment_alias_config_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.environmentAliasConfigInput"></a>

```python
environment_alias_config_input: IResolvable | Amplifygen3EnvironmentWebEnvironmentAliasConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig">Amplifygen3EnvironmentWebEnvironmentAliasConfig</a>

---

##### `skew_protection_config_input`<sup>Optional</sup> <a name="skew_protection_config_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.skewProtectionConfigInput"></a>

```python
skew_protection_config_input: IResolvable | Amplifygen3EnvironmentWebSkewProtectionConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig">Amplifygen3EnvironmentWebSkewProtectionConfig</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3EnvironmentWeb
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb">Amplifygen3EnvironmentWeb</a>

---


### Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference <a name="Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer"></a>

```python
from cdktn_provider_awscc import amplifygen3_environment

amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resetCookieMaxAgeSeconds">reset_cookie_max_age_seconds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resetStatus">reset_status</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_cookie_max_age_seconds` <a name="reset_cookie_max_age_seconds" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resetCookieMaxAgeSeconds"></a>

```python
def reset_cookie_max_age_seconds() -> None
```

##### `reset_status` <a name="reset_status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resetStatus"></a>

```python
def reset_status() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSecondsInput">cookie_max_age_seconds_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.statusInput">status_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSeconds">cookie_max_age_seconds</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.status">status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig">Amplifygen3EnvironmentWebSkewProtectionConfig</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `cookie_max_age_seconds_input`<sup>Optional</sup> <a name="cookie_max_age_seconds_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSecondsInput"></a>

```python
cookie_max_age_seconds_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `status_input`<sup>Optional</sup> <a name="status_input" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.statusInput"></a>

```python
status_input: str
```

- *Type:* str

---

##### `cookie_max_age_seconds`<sup>Required</sup> <a name="cookie_max_age_seconds" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSeconds"></a>

```python
cookie_max_age_seconds: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.status"></a>

```python
status: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Amplifygen3EnvironmentWebSkewProtectionConfig
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig">Amplifygen3EnvironmentWebSkewProtectionConfig</a>

---



