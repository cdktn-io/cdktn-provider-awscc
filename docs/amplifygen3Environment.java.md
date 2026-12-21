# `amplifygen3Environment` Submodule <a name="`amplifygen3Environment` Submodule" id="@cdktn/provider-awscc.amplifygen3Environment"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### Amplifygen3Environment <a name="Amplifygen3Environment" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment"></a>

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment awscc_amplifygen3_environment}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3Environment;

Amplifygen3Environment.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .appName(java.lang.String)
    .environmentName(java.lang.String)
    .environmentRoleArn(java.lang.String)
//  .backend(Amplifygen3EnvironmentBackend)
//  .environmentRolePermissionMode(java.lang.String)
//  .environmentVariables(IResolvable|java.util.List<Amplifygen3EnvironmentEnvironmentVariables>)
//  .gradualRolloutConfig(Amplifygen3EnvironmentGradualRolloutConfig)
//  .networkConfig(Amplifygen3EnvironmentNetworkConfig)
//  .sourceConfig(Amplifygen3EnvironmentSourceConfig)
//  .tags(IResolvable|java.util.List<Amplifygen3EnvironmentTags>)
//  .wafLogConfigs(IResolvable|java.util.List<Amplifygen3EnvironmentWafLogConfigs>)
//  .web(Amplifygen3EnvironmentWeb)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.appName">appName</a></code> | <code>java.lang.String</code> | The name of the app the environment belongs to. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.environmentName">environmentName</a></code> | <code>java.lang.String</code> | The name of the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.environmentRoleArn">environmentRoleArn</a></code> | <code>java.lang.String</code> | The ARN of the IAM role that the environment's compute assumes. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.backend">backend</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend">Amplifygen3EnvironmentBackend</a></code> | Backend settings for the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.environmentRolePermissionMode">environmentRolePermissionMode</a></code> | <code>java.lang.String</code> | SCOPED limits the role with session policies; FULL assumes it with its full permissions. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.environmentVariables">environmentVariables</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables">Amplifygen3EnvironmentEnvironmentVariables</a>></code> | Environment variables for the environment. Changes take effect on the next deployment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.gradualRolloutConfig">gradualRolloutConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig">Amplifygen3EnvironmentGradualRolloutConfig</a></code> | How deployments roll out to the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.networkConfig">networkConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig">Amplifygen3EnvironmentNetworkConfig</a></code> | The network connectors that the environment's build and runtime compute use. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.sourceConfig">sourceConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig">Amplifygen3EnvironmentSourceConfig</a></code> | The source configuration of the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.tags">tags</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags">Amplifygen3EnvironmentTags</a>></code> | Tags to apply to the resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.wafLogConfigs">wafLogConfigs</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs">Amplifygen3EnvironmentWafLogConfigs</a>></code> | WAF log delivery settings. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.web">web</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb">Amplifygen3EnvironmentWeb</a></code> | Web hosting settings for the environment. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `appName`<sup>Required</sup> <a name="appName" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.appName"></a>

- *Type:* java.lang.String

The name of the app the environment belongs to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#app_name Amplifygen3Environment#app_name}

---

##### `environmentName`<sup>Required</sup> <a name="environmentName" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.environmentName"></a>

- *Type:* java.lang.String

The name of the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#environment_name Amplifygen3Environment#environment_name}

---

##### `environmentRoleArn`<sup>Required</sup> <a name="environmentRoleArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.environmentRoleArn"></a>

- *Type:* java.lang.String

The ARN of the IAM role that the environment's compute assumes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#environment_role_arn Amplifygen3Environment#environment_role_arn}

---

##### `backend`<sup>Optional</sup> <a name="backend" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.backend"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend">Amplifygen3EnvironmentBackend</a>

Backend settings for the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#backend Amplifygen3Environment#backend}

---

##### `environmentRolePermissionMode`<sup>Optional</sup> <a name="environmentRolePermissionMode" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.environmentRolePermissionMode"></a>

- *Type:* java.lang.String

SCOPED limits the role with session policies; FULL assumes it with its full permissions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#environment_role_permission_mode Amplifygen3Environment#environment_role_permission_mode}

---

##### `environmentVariables`<sup>Optional</sup> <a name="environmentVariables" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.environmentVariables"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables">Amplifygen3EnvironmentEnvironmentVariables</a>>

Environment variables for the environment. Changes take effect on the next deployment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#environment_variables Amplifygen3Environment#environment_variables}

---

##### `gradualRolloutConfig`<sup>Optional</sup> <a name="gradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.gradualRolloutConfig"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig">Amplifygen3EnvironmentGradualRolloutConfig</a>

How deployments roll out to the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#gradual_rollout_config Amplifygen3Environment#gradual_rollout_config}

---

##### `networkConfig`<sup>Optional</sup> <a name="networkConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.networkConfig"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig">Amplifygen3EnvironmentNetworkConfig</a>

The network connectors that the environment's build and runtime compute use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#network_config Amplifygen3Environment#network_config}

---

##### `sourceConfig`<sup>Optional</sup> <a name="sourceConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.sourceConfig"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig">Amplifygen3EnvironmentSourceConfig</a>

The source configuration of the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#source_config Amplifygen3Environment#source_config}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.tags"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags">Amplifygen3EnvironmentTags</a>>

Tags to apply to the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#tags Amplifygen3Environment#tags}

---

##### `wafLogConfigs`<sup>Optional</sup> <a name="wafLogConfigs" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.Initializer.parameter.wafLogConfigs"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs">Amplifygen3EnvironmentWafLogConfigs</a>>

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
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putBackend">putBackend</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putEnvironmentVariables">putEnvironmentVariables</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putGradualRolloutConfig">putGradualRolloutConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putNetworkConfig">putNetworkConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putSourceConfig">putSourceConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putTags">putTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putWafLogConfigs">putWafLogConfigs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putWeb">putWeb</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetBackend">resetBackend</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetEnvironmentRolePermissionMode">resetEnvironmentRolePermissionMode</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetEnvironmentVariables">resetEnvironmentVariables</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetGradualRolloutConfig">resetGradualRolloutConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetNetworkConfig">resetNetworkConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetSourceConfig">resetSourceConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetTags">resetTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetWafLogConfigs">resetWafLogConfigs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetWeb">resetWeb</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putBackend` <a name="putBackend" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putBackend"></a>

```java
public void putBackend(Amplifygen3EnvironmentBackend value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putBackend.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend">Amplifygen3EnvironmentBackend</a>

---

##### `putEnvironmentVariables` <a name="putEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putEnvironmentVariables"></a>

```java
public void putEnvironmentVariables(IResolvable|java.util.List<Amplifygen3EnvironmentEnvironmentVariables> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putEnvironmentVariables.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables">Amplifygen3EnvironmentEnvironmentVariables</a>>

---

##### `putGradualRolloutConfig` <a name="putGradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putGradualRolloutConfig"></a>

```java
public void putGradualRolloutConfig(Amplifygen3EnvironmentGradualRolloutConfig value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putGradualRolloutConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig">Amplifygen3EnvironmentGradualRolloutConfig</a>

---

##### `putNetworkConfig` <a name="putNetworkConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putNetworkConfig"></a>

```java
public void putNetworkConfig(Amplifygen3EnvironmentNetworkConfig value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putNetworkConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig">Amplifygen3EnvironmentNetworkConfig</a>

---

##### `putSourceConfig` <a name="putSourceConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putSourceConfig"></a>

```java
public void putSourceConfig(Amplifygen3EnvironmentSourceConfig value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putSourceConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig">Amplifygen3EnvironmentSourceConfig</a>

---

##### `putTags` <a name="putTags" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putTags"></a>

```java
public void putTags(IResolvable|java.util.List<Amplifygen3EnvironmentTags> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putTags.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags">Amplifygen3EnvironmentTags</a>>

---

##### `putWafLogConfigs` <a name="putWafLogConfigs" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putWafLogConfigs"></a>

```java
public void putWafLogConfigs(IResolvable|java.util.List<Amplifygen3EnvironmentWafLogConfigs> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putWafLogConfigs.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs">Amplifygen3EnvironmentWafLogConfigs</a>>

---

##### `putWeb` <a name="putWeb" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putWeb"></a>

```java
public void putWeb(Amplifygen3EnvironmentWeb value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.putWeb.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb">Amplifygen3EnvironmentWeb</a>

---

##### `resetBackend` <a name="resetBackend" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetBackend"></a>

```java
public void resetBackend()
```

##### `resetEnvironmentRolePermissionMode` <a name="resetEnvironmentRolePermissionMode" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetEnvironmentRolePermissionMode"></a>

```java
public void resetEnvironmentRolePermissionMode()
```

##### `resetEnvironmentVariables` <a name="resetEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetEnvironmentVariables"></a>

```java
public void resetEnvironmentVariables()
```

##### `resetGradualRolloutConfig` <a name="resetGradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetGradualRolloutConfig"></a>

```java
public void resetGradualRolloutConfig()
```

##### `resetNetworkConfig` <a name="resetNetworkConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetNetworkConfig"></a>

```java
public void resetNetworkConfig()
```

##### `resetSourceConfig` <a name="resetSourceConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetSourceConfig"></a>

```java
public void resetSourceConfig()
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetTags"></a>

```java
public void resetTags()
```

##### `resetWafLogConfigs` <a name="resetWafLogConfigs" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetWafLogConfigs"></a>

```java
public void resetWafLogConfigs()
```

##### `resetWeb` <a name="resetWeb" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.resetWeb"></a>

```java
public void resetWeb()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a Amplifygen3Environment resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isConstruct"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3Environment;

Amplifygen3Environment.isConstruct(java.lang.Object x)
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

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isTerraformElement"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3Environment;

Amplifygen3Environment.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isTerraformResource"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3Environment;

Amplifygen3Environment.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.generateConfigForImport"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3Environment;

Amplifygen3Environment.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),Amplifygen3Environment.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a Amplifygen3Environment resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the Amplifygen3Environment to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing Amplifygen3Environment that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the Amplifygen3Environment to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.backend">backend</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference">Amplifygen3EnvironmentBackendOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.createdAt">createdAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentArn">environmentArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentVariables">environmentVariables</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList">Amplifygen3EnvironmentEnvironmentVariablesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.gradualRolloutConfig">gradualRolloutConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference">Amplifygen3EnvironmentGradualRolloutConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.networkConfig">networkConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference">Amplifygen3EnvironmentNetworkConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.sourceConfig">sourceConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference">Amplifygen3EnvironmentSourceConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList">Amplifygen3EnvironmentTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.type">type</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.wafLogConfigs">wafLogConfigs</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList">Amplifygen3EnvironmentWafLogConfigsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.web">web</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference">Amplifygen3EnvironmentWebOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.appNameInput">appNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.backendInput">backendInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend">Amplifygen3EnvironmentBackend</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentNameInput">environmentNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentRoleArnInput">environmentRoleArnInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentRolePermissionModeInput">environmentRolePermissionModeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentVariablesInput">environmentVariablesInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables">Amplifygen3EnvironmentEnvironmentVariables</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.gradualRolloutConfigInput">gradualRolloutConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig">Amplifygen3EnvironmentGradualRolloutConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.networkConfigInput">networkConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig">Amplifygen3EnvironmentNetworkConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.sourceConfigInput">sourceConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig">Amplifygen3EnvironmentSourceConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.tagsInput">tagsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags">Amplifygen3EnvironmentTags</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.wafLogConfigsInput">wafLogConfigsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs">Amplifygen3EnvironmentWafLogConfigs</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.webInput">webInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb">Amplifygen3EnvironmentWeb</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.appName">appName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentName">environmentName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentRoleArn">environmentRoleArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentRolePermissionMode">environmentRolePermissionMode</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `backend`<sup>Required</sup> <a name="backend" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.backend"></a>

```java
public Amplifygen3EnvironmentBackendOutputReference getBackend();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference">Amplifygen3EnvironmentBackendOutputReference</a>

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.createdAt"></a>

```java
public java.lang.String getCreatedAt();
```

- *Type:* java.lang.String

---

##### `environmentArn`<sup>Required</sup> <a name="environmentArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentArn"></a>

```java
public java.lang.String getEnvironmentArn();
```

- *Type:* java.lang.String

---

##### `environmentVariables`<sup>Required</sup> <a name="environmentVariables" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentVariables"></a>

```java
public Amplifygen3EnvironmentEnvironmentVariablesList getEnvironmentVariables();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList">Amplifygen3EnvironmentEnvironmentVariablesList</a>

---

##### `gradualRolloutConfig`<sup>Required</sup> <a name="gradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.gradualRolloutConfig"></a>

```java
public Amplifygen3EnvironmentGradualRolloutConfigOutputReference getGradualRolloutConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference">Amplifygen3EnvironmentGradualRolloutConfigOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `networkConfig`<sup>Required</sup> <a name="networkConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.networkConfig"></a>

```java
public Amplifygen3EnvironmentNetworkConfigOutputReference getNetworkConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference">Amplifygen3EnvironmentNetworkConfigOutputReference</a>

---

##### `sourceConfig`<sup>Required</sup> <a name="sourceConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.sourceConfig"></a>

```java
public Amplifygen3EnvironmentSourceConfigOutputReference getSourceConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference">Amplifygen3EnvironmentSourceConfigOutputReference</a>

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.tags"></a>

```java
public Amplifygen3EnvironmentTagsList getTags();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList">Amplifygen3EnvironmentTagsList</a>

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.type"></a>

```java
public java.lang.String getType();
```

- *Type:* java.lang.String

---

##### `wafLogConfigs`<sup>Required</sup> <a name="wafLogConfigs" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.wafLogConfigs"></a>

```java
public Amplifygen3EnvironmentWafLogConfigsList getWafLogConfigs();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList">Amplifygen3EnvironmentWafLogConfigsList</a>

---

##### `web`<sup>Required</sup> <a name="web" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.web"></a>

```java
public Amplifygen3EnvironmentWebOutputReference getWeb();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference">Amplifygen3EnvironmentWebOutputReference</a>

---

##### `appNameInput`<sup>Optional</sup> <a name="appNameInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.appNameInput"></a>

```java
public java.lang.String getAppNameInput();
```

- *Type:* java.lang.String

---

##### `backendInput`<sup>Optional</sup> <a name="backendInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.backendInput"></a>

```java
public IResolvable|Amplifygen3EnvironmentBackend getBackendInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend">Amplifygen3EnvironmentBackend</a>

---

##### `environmentNameInput`<sup>Optional</sup> <a name="environmentNameInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentNameInput"></a>

```java
public java.lang.String getEnvironmentNameInput();
```

- *Type:* java.lang.String

---

##### `environmentRoleArnInput`<sup>Optional</sup> <a name="environmentRoleArnInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentRoleArnInput"></a>

```java
public java.lang.String getEnvironmentRoleArnInput();
```

- *Type:* java.lang.String

---

##### `environmentRolePermissionModeInput`<sup>Optional</sup> <a name="environmentRolePermissionModeInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentRolePermissionModeInput"></a>

```java
public java.lang.String getEnvironmentRolePermissionModeInput();
```

- *Type:* java.lang.String

---

##### `environmentVariablesInput`<sup>Optional</sup> <a name="environmentVariablesInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentVariablesInput"></a>

```java
public IResolvable|java.util.List<Amplifygen3EnvironmentEnvironmentVariables> getEnvironmentVariablesInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables">Amplifygen3EnvironmentEnvironmentVariables</a>>

---

##### `gradualRolloutConfigInput`<sup>Optional</sup> <a name="gradualRolloutConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.gradualRolloutConfigInput"></a>

```java
public IResolvable|Amplifygen3EnvironmentGradualRolloutConfig getGradualRolloutConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig">Amplifygen3EnvironmentGradualRolloutConfig</a>

---

##### `networkConfigInput`<sup>Optional</sup> <a name="networkConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.networkConfigInput"></a>

```java
public IResolvable|Amplifygen3EnvironmentNetworkConfig getNetworkConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig">Amplifygen3EnvironmentNetworkConfig</a>

---

##### `sourceConfigInput`<sup>Optional</sup> <a name="sourceConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.sourceConfigInput"></a>

```java
public IResolvable|Amplifygen3EnvironmentSourceConfig getSourceConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig">Amplifygen3EnvironmentSourceConfig</a>

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.tagsInput"></a>

```java
public IResolvable|java.util.List<Amplifygen3EnvironmentTags> getTagsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags">Amplifygen3EnvironmentTags</a>>

---

##### `wafLogConfigsInput`<sup>Optional</sup> <a name="wafLogConfigsInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.wafLogConfigsInput"></a>

```java
public IResolvable|java.util.List<Amplifygen3EnvironmentWafLogConfigs> getWafLogConfigsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs">Amplifygen3EnvironmentWafLogConfigs</a>>

---

##### `webInput`<sup>Optional</sup> <a name="webInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.webInput"></a>

```java
public IResolvable|Amplifygen3EnvironmentWeb getWebInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb">Amplifygen3EnvironmentWeb</a>

---

##### `appName`<sup>Required</sup> <a name="appName" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.appName"></a>

```java
public java.lang.String getAppName();
```

- *Type:* java.lang.String

---

##### `environmentName`<sup>Required</sup> <a name="environmentName" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentName"></a>

```java
public java.lang.String getEnvironmentName();
```

- *Type:* java.lang.String

---

##### `environmentRoleArn`<sup>Required</sup> <a name="environmentRoleArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentRoleArn"></a>

```java
public java.lang.String getEnvironmentRoleArn();
```

- *Type:* java.lang.String

---

##### `environmentRolePermissionMode`<sup>Required</sup> <a name="environmentRolePermissionMode" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.environmentRolePermissionMode"></a>

```java
public java.lang.String getEnvironmentRolePermissionMode();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3Environment.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### Amplifygen3EnvironmentBackend <a name="Amplifygen3EnvironmentBackend" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentBackend;

Amplifygen3EnvironmentBackend.builder()
//  .auth(java.lang.String)
//  .database(Amplifygen3EnvironmentBackendDatabase)
//  .databaseLogConfig(Amplifygen3EnvironmentBackendDatabaseLogConfig)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend.property.auth">auth</a></code> | <code>java.lang.String</code> | The authentication configuration document. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend.property.database">database</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase">Amplifygen3EnvironmentBackendDatabase</a></code> | Database settings for the environment's backend. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend.property.databaseLogConfig">databaseLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig">Amplifygen3EnvironmentBackendDatabaseLogConfig</a></code> | Database log delivery settings. |

---

##### `auth`<sup>Optional</sup> <a name="auth" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend.property.auth"></a>

```java
public java.lang.String getAuth();
```

- *Type:* java.lang.String

The authentication configuration document.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#auth Amplifygen3Environment#auth}

---

##### `database`<sup>Optional</sup> <a name="database" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend.property.database"></a>

```java
public Amplifygen3EnvironmentBackendDatabase getDatabase();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase">Amplifygen3EnvironmentBackendDatabase</a>

Database settings for the environment's backend.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#database Amplifygen3Environment#database}

---

##### `databaseLogConfig`<sup>Optional</sup> <a name="databaseLogConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend.property.databaseLogConfig"></a>

```java
public Amplifygen3EnvironmentBackendDatabaseLogConfig getDatabaseLogConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig">Amplifygen3EnvironmentBackendDatabaseLogConfig</a>

Database log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#database_log_config Amplifygen3Environment#database_log_config}

---

### Amplifygen3EnvironmentBackendDatabase <a name="Amplifygen3EnvironmentBackendDatabase" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentBackendDatabase;

Amplifygen3EnvironmentBackendDatabase.builder()
//  .backupRetentionDays(java.lang.Number)
//  .maxBackendCapacityUnits(java.lang.Number)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase.property.backupRetentionDays">backupRetentionDays</a></code> | <code>java.lang.Number</code> | The number of days to keep database backups. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase.property.maxBackendCapacityUnits">maxBackendCapacityUnits</a></code> | <code>java.lang.Number</code> | The maximum backend capacity units. |

---

##### `backupRetentionDays`<sup>Optional</sup> <a name="backupRetentionDays" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase.property.backupRetentionDays"></a>

```java
public java.lang.Number getBackupRetentionDays();
```

- *Type:* java.lang.Number

The number of days to keep database backups.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#backup_retention_days Amplifygen3Environment#backup_retention_days}

---

##### `maxBackendCapacityUnits`<sup>Optional</sup> <a name="maxBackendCapacityUnits" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase.property.maxBackendCapacityUnits"></a>

```java
public java.lang.Number getMaxBackendCapacityUnits();
```

- *Type:* java.lang.Number

The maximum backend capacity units.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#max_backend_capacity_units Amplifygen3Environment#max_backend_capacity_units}

---

### Amplifygen3EnvironmentBackendDatabaseLogConfig <a name="Amplifygen3EnvironmentBackendDatabaseLogConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentBackendDatabaseLogConfig;

Amplifygen3EnvironmentBackendDatabaseLogConfig.builder()
//  .cloudwatchLogsConfig(Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig)
//  .s3Config(Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig.property.cloudwatchLogsConfig">cloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a></code> | Delivery of database logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig.property.s3Config">s3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config</a></code> | Delivery of database logs to Amazon S3. |

---

##### `cloudwatchLogsConfig`<sup>Optional</sup> <a name="cloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig.property.cloudwatchLogsConfig"></a>

```java
public Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig getCloudwatchLogsConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a>

Delivery of database logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#cloudwatch_logs_config Amplifygen3Environment#cloudwatch_logs_config}

---

##### `s3Config`<sup>Optional</sup> <a name="s3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig.property.s3Config"></a>

```java
public Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config getS3Config();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config</a>

Delivery of database logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#s3_config Amplifygen3Environment#s3_config}

---

### Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig <a name="Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig;

Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.builder()
//  .samplingRate(java.lang.Number)
//  .status(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.samplingRate">samplingRate</a></code> | <code>java.lang.Number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.status">status</a></code> | <code>java.lang.String</code> | Whether delivery is enabled. |

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.samplingRate"></a>

```java
public java.lang.Number getSamplingRate();
```

- *Type:* java.lang.Number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#sampling_rate Amplifygen3Environment#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

### Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config <a name="Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config;

Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config.builder()
//  .bucketArn(java.lang.String)
//  .samplingRate(java.lang.Number)
//  .status(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config.property.bucketArn">bucketArn</a></code> | <code>java.lang.String</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config.property.samplingRate">samplingRate</a></code> | <code>java.lang.Number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config.property.status">status</a></code> | <code>java.lang.String</code> | Whether delivery is enabled. |

---

##### `bucketArn`<sup>Optional</sup> <a name="bucketArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config.property.bucketArn"></a>

```java
public java.lang.String getBucketArn();
```

- *Type:* java.lang.String

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#bucket_arn Amplifygen3Environment#bucket_arn}

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config.property.samplingRate"></a>

```java
public java.lang.Number getSamplingRate();
```

- *Type:* java.lang.Number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#sampling_rate Amplifygen3Environment#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

### Amplifygen3EnvironmentConfig <a name="Amplifygen3EnvironmentConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentConfig;

Amplifygen3EnvironmentConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .appName(java.lang.String)
    .environmentName(java.lang.String)
    .environmentRoleArn(java.lang.String)
//  .backend(Amplifygen3EnvironmentBackend)
//  .environmentRolePermissionMode(java.lang.String)
//  .environmentVariables(IResolvable|java.util.List<Amplifygen3EnvironmentEnvironmentVariables>)
//  .gradualRolloutConfig(Amplifygen3EnvironmentGradualRolloutConfig)
//  .networkConfig(Amplifygen3EnvironmentNetworkConfig)
//  .sourceConfig(Amplifygen3EnvironmentSourceConfig)
//  .tags(IResolvable|java.util.List<Amplifygen3EnvironmentTags>)
//  .wafLogConfigs(IResolvable|java.util.List<Amplifygen3EnvironmentWafLogConfigs>)
//  .web(Amplifygen3EnvironmentWeb)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.appName">appName</a></code> | <code>java.lang.String</code> | The name of the app the environment belongs to. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.environmentName">environmentName</a></code> | <code>java.lang.String</code> | The name of the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.environmentRoleArn">environmentRoleArn</a></code> | <code>java.lang.String</code> | The ARN of the IAM role that the environment's compute assumes. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.backend">backend</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend">Amplifygen3EnvironmentBackend</a></code> | Backend settings for the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.environmentRolePermissionMode">environmentRolePermissionMode</a></code> | <code>java.lang.String</code> | SCOPED limits the role with session policies; FULL assumes it with its full permissions. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.environmentVariables">environmentVariables</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables">Amplifygen3EnvironmentEnvironmentVariables</a>></code> | Environment variables for the environment. Changes take effect on the next deployment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.gradualRolloutConfig">gradualRolloutConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig">Amplifygen3EnvironmentGradualRolloutConfig</a></code> | How deployments roll out to the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.networkConfig">networkConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig">Amplifygen3EnvironmentNetworkConfig</a></code> | The network connectors that the environment's build and runtime compute use. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.sourceConfig">sourceConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig">Amplifygen3EnvironmentSourceConfig</a></code> | The source configuration of the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.tags">tags</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags">Amplifygen3EnvironmentTags</a>></code> | Tags to apply to the resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.wafLogConfigs">wafLogConfigs</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs">Amplifygen3EnvironmentWafLogConfigs</a>></code> | WAF log delivery settings. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.web">web</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb">Amplifygen3EnvironmentWeb</a></code> | Web hosting settings for the environment. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `appName`<sup>Required</sup> <a name="appName" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.appName"></a>

```java
public java.lang.String getAppName();
```

- *Type:* java.lang.String

The name of the app the environment belongs to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#app_name Amplifygen3Environment#app_name}

---

##### `environmentName`<sup>Required</sup> <a name="environmentName" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.environmentName"></a>

```java
public java.lang.String getEnvironmentName();
```

- *Type:* java.lang.String

The name of the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#environment_name Amplifygen3Environment#environment_name}

---

##### `environmentRoleArn`<sup>Required</sup> <a name="environmentRoleArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.environmentRoleArn"></a>

```java
public java.lang.String getEnvironmentRoleArn();
```

- *Type:* java.lang.String

The ARN of the IAM role that the environment's compute assumes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#environment_role_arn Amplifygen3Environment#environment_role_arn}

---

##### `backend`<sup>Optional</sup> <a name="backend" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.backend"></a>

```java
public Amplifygen3EnvironmentBackend getBackend();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend">Amplifygen3EnvironmentBackend</a>

Backend settings for the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#backend Amplifygen3Environment#backend}

---

##### `environmentRolePermissionMode`<sup>Optional</sup> <a name="environmentRolePermissionMode" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.environmentRolePermissionMode"></a>

```java
public java.lang.String getEnvironmentRolePermissionMode();
```

- *Type:* java.lang.String

SCOPED limits the role with session policies; FULL assumes it with its full permissions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#environment_role_permission_mode Amplifygen3Environment#environment_role_permission_mode}

---

##### `environmentVariables`<sup>Optional</sup> <a name="environmentVariables" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.environmentVariables"></a>

```java
public IResolvable|java.util.List<Amplifygen3EnvironmentEnvironmentVariables> getEnvironmentVariables();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables">Amplifygen3EnvironmentEnvironmentVariables</a>>

Environment variables for the environment. Changes take effect on the next deployment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#environment_variables Amplifygen3Environment#environment_variables}

---

##### `gradualRolloutConfig`<sup>Optional</sup> <a name="gradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.gradualRolloutConfig"></a>

```java
public Amplifygen3EnvironmentGradualRolloutConfig getGradualRolloutConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig">Amplifygen3EnvironmentGradualRolloutConfig</a>

How deployments roll out to the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#gradual_rollout_config Amplifygen3Environment#gradual_rollout_config}

---

##### `networkConfig`<sup>Optional</sup> <a name="networkConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.networkConfig"></a>

```java
public Amplifygen3EnvironmentNetworkConfig getNetworkConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig">Amplifygen3EnvironmentNetworkConfig</a>

The network connectors that the environment's build and runtime compute use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#network_config Amplifygen3Environment#network_config}

---

##### `sourceConfig`<sup>Optional</sup> <a name="sourceConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.sourceConfig"></a>

```java
public Amplifygen3EnvironmentSourceConfig getSourceConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig">Amplifygen3EnvironmentSourceConfig</a>

The source configuration of the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#source_config Amplifygen3Environment#source_config}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.tags"></a>

```java
public IResolvable|java.util.List<Amplifygen3EnvironmentTags> getTags();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags">Amplifygen3EnvironmentTags</a>>

Tags to apply to the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#tags Amplifygen3Environment#tags}

---

##### `wafLogConfigs`<sup>Optional</sup> <a name="wafLogConfigs" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.wafLogConfigs"></a>

```java
public IResolvable|java.util.List<Amplifygen3EnvironmentWafLogConfigs> getWafLogConfigs();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs">Amplifygen3EnvironmentWafLogConfigs</a>>

WAF log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#waf_log_configs Amplifygen3Environment#waf_log_configs}

---

##### `web`<sup>Optional</sup> <a name="web" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentConfig.property.web"></a>

```java
public Amplifygen3EnvironmentWeb getWeb();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb">Amplifygen3EnvironmentWeb</a>

Web hosting settings for the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#web Amplifygen3Environment#web}

---

### Amplifygen3EnvironmentEnvironmentVariables <a name="Amplifygen3EnvironmentEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentEnvironmentVariables;

Amplifygen3EnvironmentEnvironmentVariables.builder()
//  .comment(java.lang.String)
//  .key(java.lang.String)
//  .scope(java.lang.String)
//  .type(java.lang.String)
//  .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.comment">comment</a></code> | <code>java.lang.String</code> | A comment about the environment variable. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.key">key</a></code> | <code>java.lang.String</code> | The name of the environment variable. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.scope">scope</a></code> | <code>java.lang.String</code> | Where the environment variable is available. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.type">type</a></code> | <code>java.lang.String</code> | Whether the value is plaintext or sensitive. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.value">value</a></code> | <code>java.lang.String</code> | The write-only value of the environment variable. |

---

##### `comment`<sup>Optional</sup> <a name="comment" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.comment"></a>

```java
public java.lang.String getComment();
```

- *Type:* java.lang.String

A comment about the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#comment Amplifygen3Environment#comment}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

The name of the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#key Amplifygen3Environment#key}

---

##### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.scope"></a>

```java
public java.lang.String getScope();
```

- *Type:* java.lang.String

Where the environment variable is available.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#scope Amplifygen3Environment#scope}

---

##### `type`<sup>Optional</sup> <a name="type" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.type"></a>

```java
public java.lang.String getType();
```

- *Type:* java.lang.String

Whether the value is plaintext or sensitive.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#type Amplifygen3Environment#type}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

The write-only value of the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#value Amplifygen3Environment#value}

---

### Amplifygen3EnvironmentGradualRolloutConfig <a name="Amplifygen3EnvironmentGradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentGradualRolloutConfig;

Amplifygen3EnvironmentGradualRolloutConfig.builder()
//  .presetConfig(Amplifygen3EnvironmentGradualRolloutConfigPresetConfig)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig.property.presetConfig">presetConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig">Amplifygen3EnvironmentGradualRolloutConfigPresetConfig</a></code> | A preset gradual rollout strategy. |

---

##### `presetConfig`<sup>Optional</sup> <a name="presetConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig.property.presetConfig"></a>

```java
public Amplifygen3EnvironmentGradualRolloutConfigPresetConfig getPresetConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig">Amplifygen3EnvironmentGradualRolloutConfigPresetConfig</a>

A preset gradual rollout strategy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#preset_config Amplifygen3Environment#preset_config}

---

### Amplifygen3EnvironmentGradualRolloutConfigPresetConfig <a name="Amplifygen3EnvironmentGradualRolloutConfigPresetConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig;

Amplifygen3EnvironmentGradualRolloutConfigPresetConfig.builder()
//  .preset(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig.property.preset">preset</a></code> | <code>java.lang.String</code> | The rollout preset. |

---

##### `preset`<sup>Optional</sup> <a name="preset" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig.property.preset"></a>

```java
public java.lang.String getPreset();
```

- *Type:* java.lang.String

The rollout preset.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#preset Amplifygen3Environment#preset}

---

### Amplifygen3EnvironmentNetworkConfig <a name="Amplifygen3EnvironmentNetworkConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentNetworkConfig;

Amplifygen3EnvironmentNetworkConfig.builder()
//  .buildNetworkConnectorArn(java.lang.String)
//  .computeNetworkConnectorArn(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig.property.buildNetworkConnectorArn">buildNetworkConnectorArn</a></code> | <code>java.lang.String</code> | The ARN of the network connector that builds use. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig.property.computeNetworkConnectorArn">computeNetworkConnectorArn</a></code> | <code>java.lang.String</code> | The ARN of the network connector that runtime compute uses. |

---

##### `buildNetworkConnectorArn`<sup>Optional</sup> <a name="buildNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig.property.buildNetworkConnectorArn"></a>

```java
public java.lang.String getBuildNetworkConnectorArn();
```

- *Type:* java.lang.String

The ARN of the network connector that builds use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#build_network_connector_arn Amplifygen3Environment#build_network_connector_arn}

---

##### `computeNetworkConnectorArn`<sup>Optional</sup> <a name="computeNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig.property.computeNetworkConnectorArn"></a>

```java
public java.lang.String getComputeNetworkConnectorArn();
```

- *Type:* java.lang.String

The ARN of the network connector that runtime compute uses.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#compute_network_connector_arn Amplifygen3Environment#compute_network_connector_arn}

---

### Amplifygen3EnvironmentSourceConfig <a name="Amplifygen3EnvironmentSourceConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentSourceConfig;

Amplifygen3EnvironmentSourceConfig.builder()
//  .gitSource(Amplifygen3EnvironmentSourceConfigGitSource)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig.property.gitSource">gitSource</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource">Amplifygen3EnvironmentSourceConfigGitSource</a></code> | The Git branches the environment deploys from. |

---

##### `gitSource`<sup>Optional</sup> <a name="gitSource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig.property.gitSource"></a>

```java
public Amplifygen3EnvironmentSourceConfigGitSource getGitSource();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource">Amplifygen3EnvironmentSourceConfigGitSource</a>

The Git branches the environment deploys from.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#git_source Amplifygen3Environment#git_source}

---

### Amplifygen3EnvironmentSourceConfigGitSource <a name="Amplifygen3EnvironmentSourceConfigGitSource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentSourceConfigGitSource;

Amplifygen3EnvironmentSourceConfigGitSource.builder()
//  .branchMatchPatterns(java.util.List<java.lang.String>)
//  .deploymentTriggerEvents(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource.property.branchMatchPatterns">branchMatchPatterns</a></code> | <code>java.util.List<java.lang.String></code> | Patterns of the branches that the environment deploys. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource.property.deploymentTriggerEvents">deploymentTriggerEvents</a></code> | <code>java.util.List<java.lang.String></code> | The Git events that start a deployment. |

---

##### `branchMatchPatterns`<sup>Optional</sup> <a name="branchMatchPatterns" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource.property.branchMatchPatterns"></a>

```java
public java.util.List<java.lang.String> getBranchMatchPatterns();
```

- *Type:* java.util.List<java.lang.String>

Patterns of the branches that the environment deploys.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#branch_match_patterns Amplifygen3Environment#branch_match_patterns}

---

##### `deploymentTriggerEvents`<sup>Optional</sup> <a name="deploymentTriggerEvents" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource.property.deploymentTriggerEvents"></a>

```java
public java.util.List<java.lang.String> getDeploymentTriggerEvents();
```

- *Type:* java.util.List<java.lang.String>

The Git events that start a deployment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#deployment_trigger_events Amplifygen3Environment#deployment_trigger_events}

---

### Amplifygen3EnvironmentTags <a name="Amplifygen3EnvironmentTags" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentTags;

Amplifygen3EnvironmentTags.builder()
//  .key(java.lang.String)
//  .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags.property.key">key</a></code> | <code>java.lang.String</code> | The tag key. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags.property.value">value</a></code> | <code>java.lang.String</code> | The tag value. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

The tag key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#key Amplifygen3Environment#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

The tag value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#value Amplifygen3Environment#value}

---

### Amplifygen3EnvironmentWafLogConfigs <a name="Amplifygen3EnvironmentWafLogConfigs" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentWafLogConfigs;

Amplifygen3EnvironmentWafLogConfigs.builder()
//  .cloudwatchLogsConfig(Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig)
//  .s3Config(Amplifygen3EnvironmentWafLogConfigsS3Config)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs.property.cloudwatchLogsConfig">cloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig</a></code> | Delivery of WAF logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs.property.s3Config">s3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config">Amplifygen3EnvironmentWafLogConfigsS3Config</a></code> | Delivery of WAF logs to Amazon S3. |

---

##### `cloudwatchLogsConfig`<sup>Optional</sup> <a name="cloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs.property.cloudwatchLogsConfig"></a>

```java
public Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig getCloudwatchLogsConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig</a>

Delivery of WAF logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#cloudwatch_logs_config Amplifygen3Environment#cloudwatch_logs_config}

---

##### `s3Config`<sup>Optional</sup> <a name="s3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs.property.s3Config"></a>

```java
public Amplifygen3EnvironmentWafLogConfigsS3Config getS3Config();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config">Amplifygen3EnvironmentWafLogConfigsS3Config</a>

Delivery of WAF logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#s3_config Amplifygen3Environment#s3_config}

---

### Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig <a name="Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig;

Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.builder()
//  .logGroupArn(java.lang.String)
//  .samplingRate(java.lang.Number)
//  .scope(java.lang.String)
//  .status(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.property.logGroupArn">logGroupArn</a></code> | <code>java.lang.String</code> | The ARN of the log group that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.property.samplingRate">samplingRate</a></code> | <code>java.lang.Number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.property.scope">scope</a></code> | <code>java.lang.String</code> | Which requests to log. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.property.status">status</a></code> | <code>java.lang.String</code> | Whether delivery is enabled. |

---

##### `logGroupArn`<sup>Optional</sup> <a name="logGroupArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.property.logGroupArn"></a>

```java
public java.lang.String getLogGroupArn();
```

- *Type:* java.lang.String

The ARN of the log group that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#log_group_arn Amplifygen3Environment#log_group_arn}

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.property.samplingRate"></a>

```java
public java.lang.Number getSamplingRate();
```

- *Type:* java.lang.Number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#sampling_rate Amplifygen3Environment#sampling_rate}

---

##### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.property.scope"></a>

```java
public java.lang.String getScope();
```

- *Type:* java.lang.String

Which requests to log.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#scope Amplifygen3Environment#scope}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

### Amplifygen3EnvironmentWafLogConfigsS3Config <a name="Amplifygen3EnvironmentWafLogConfigsS3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentWafLogConfigsS3Config;

Amplifygen3EnvironmentWafLogConfigsS3Config.builder()
//  .bucketArn(java.lang.String)
//  .samplingRate(java.lang.Number)
//  .scope(java.lang.String)
//  .status(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.property.bucketArn">bucketArn</a></code> | <code>java.lang.String</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.property.samplingRate">samplingRate</a></code> | <code>java.lang.Number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.property.scope">scope</a></code> | <code>java.lang.String</code> | Which requests to log. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.property.status">status</a></code> | <code>java.lang.String</code> | Whether delivery is enabled. |

---

##### `bucketArn`<sup>Optional</sup> <a name="bucketArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.property.bucketArn"></a>

```java
public java.lang.String getBucketArn();
```

- *Type:* java.lang.String

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#bucket_arn Amplifygen3Environment#bucket_arn}

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.property.samplingRate"></a>

```java
public java.lang.Number getSamplingRate();
```

- *Type:* java.lang.Number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#sampling_rate Amplifygen3Environment#sampling_rate}

---

##### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.property.scope"></a>

```java
public java.lang.String getScope();
```

- *Type:* java.lang.String

Which requests to log.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#scope Amplifygen3Environment#scope}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

### Amplifygen3EnvironmentWeb <a name="Amplifygen3EnvironmentWeb" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentWeb;

Amplifygen3EnvironmentWeb.builder()
//  .accessLogConfig(Amplifygen3EnvironmentWebAccessLogConfig)
//  .environmentAliasConfig(Amplifygen3EnvironmentWebEnvironmentAliasConfig)
//  .skewProtectionConfig(Amplifygen3EnvironmentWebSkewProtectionConfig)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb.property.accessLogConfig">accessLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig">Amplifygen3EnvironmentWebAccessLogConfig</a></code> | Access log delivery settings. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb.property.environmentAliasConfig">environmentAliasConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig">Amplifygen3EnvironmentWebEnvironmentAliasConfig</a></code> | How the environment alias routes traffic. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb.property.skewProtectionConfig">skewProtectionConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig">Amplifygen3EnvironmentWebSkewProtectionConfig</a></code> | Skew protection settings. |

---

##### `accessLogConfig`<sup>Optional</sup> <a name="accessLogConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb.property.accessLogConfig"></a>

```java
public Amplifygen3EnvironmentWebAccessLogConfig getAccessLogConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig">Amplifygen3EnvironmentWebAccessLogConfig</a>

Access log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#access_log_config Amplifygen3Environment#access_log_config}

---

##### `environmentAliasConfig`<sup>Optional</sup> <a name="environmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb.property.environmentAliasConfig"></a>

```java
public Amplifygen3EnvironmentWebEnvironmentAliasConfig getEnvironmentAliasConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig">Amplifygen3EnvironmentWebEnvironmentAliasConfig</a>

How the environment alias routes traffic.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#environment_alias_config Amplifygen3Environment#environment_alias_config}

---

##### `skewProtectionConfig`<sup>Optional</sup> <a name="skewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb.property.skewProtectionConfig"></a>

```java
public Amplifygen3EnvironmentWebSkewProtectionConfig getSkewProtectionConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig">Amplifygen3EnvironmentWebSkewProtectionConfig</a>

Skew protection settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#skew_protection_config Amplifygen3Environment#skew_protection_config}

---

### Amplifygen3EnvironmentWebAccessLogConfig <a name="Amplifygen3EnvironmentWebAccessLogConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentWebAccessLogConfig;

Amplifygen3EnvironmentWebAccessLogConfig.builder()
//  .cloudwatchLogsConfig(Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig)
//  .s3Config(Amplifygen3EnvironmentWebAccessLogConfigS3Config)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig.property.cloudwatchLogsConfig">cloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig</a></code> | Delivery of access logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig.property.s3Config">s3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config">Amplifygen3EnvironmentWebAccessLogConfigS3Config</a></code> | Delivery of access logs to Amazon S3. |

---

##### `cloudwatchLogsConfig`<sup>Optional</sup> <a name="cloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig.property.cloudwatchLogsConfig"></a>

```java
public Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig getCloudwatchLogsConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

Delivery of access logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#cloudwatch_logs_config Amplifygen3Environment#cloudwatch_logs_config}

---

##### `s3Config`<sup>Optional</sup> <a name="s3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig.property.s3Config"></a>

```java
public Amplifygen3EnvironmentWebAccessLogConfigS3Config getS3Config();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config">Amplifygen3EnvironmentWebAccessLogConfigS3Config</a>

Delivery of access logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#s3_config Amplifygen3Environment#s3_config}

---

### Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig <a name="Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig;

Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig.builder()
//  .samplingRate(java.lang.Number)
//  .status(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.samplingRate">samplingRate</a></code> | <code>java.lang.Number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.status">status</a></code> | <code>java.lang.String</code> | Whether delivery is enabled. |

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.samplingRate"></a>

```java
public java.lang.Number getSamplingRate();
```

- *Type:* java.lang.Number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#sampling_rate Amplifygen3Environment#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

### Amplifygen3EnvironmentWebAccessLogConfigS3Config <a name="Amplifygen3EnvironmentWebAccessLogConfigS3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config;

Amplifygen3EnvironmentWebAccessLogConfigS3Config.builder()
//  .bucketArn(java.lang.String)
//  .samplingRate(java.lang.Number)
//  .status(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config.property.bucketArn">bucketArn</a></code> | <code>java.lang.String</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config.property.samplingRate">samplingRate</a></code> | <code>java.lang.Number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config.property.status">status</a></code> | <code>java.lang.String</code> | Whether delivery is enabled. |

---

##### `bucketArn`<sup>Optional</sup> <a name="bucketArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config.property.bucketArn"></a>

```java
public java.lang.String getBucketArn();
```

- *Type:* java.lang.String

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#bucket_arn Amplifygen3Environment#bucket_arn}

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config.property.samplingRate"></a>

```java
public java.lang.Number getSamplingRate();
```

- *Type:* java.lang.Number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#sampling_rate Amplifygen3Environment#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

### Amplifygen3EnvironmentWebEnvironmentAliasConfig <a name="Amplifygen3EnvironmentWebEnvironmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig;

Amplifygen3EnvironmentWebEnvironmentAliasConfig.builder()
//  .routingMode(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig.property.routingMode">routingMode</a></code> | <code>java.lang.String</code> | The routing mode. |

---

##### `routingMode`<sup>Optional</sup> <a name="routingMode" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig.property.routingMode"></a>

```java
public java.lang.String getRoutingMode();
```

- *Type:* java.lang.String

The routing mode.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#routing_mode Amplifygen3Environment#routing_mode}

---

### Amplifygen3EnvironmentWebSkewProtectionConfig <a name="Amplifygen3EnvironmentWebSkewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentWebSkewProtectionConfig;

Amplifygen3EnvironmentWebSkewProtectionConfig.builder()
//  .cookieMaxAgeSeconds(java.lang.Number)
//  .status(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig.property.cookieMaxAgeSeconds">cookieMaxAgeSeconds</a></code> | <code>java.lang.Number</code> | The maximum age of the skew protection cookie, in seconds. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig.property.status">status</a></code> | <code>java.lang.String</code> | Whether skew protection is enabled. |

---

##### `cookieMaxAgeSeconds`<sup>Optional</sup> <a name="cookieMaxAgeSeconds" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig.property.cookieMaxAgeSeconds"></a>

```java
public java.lang.Number getCookieMaxAgeSeconds();
```

- *Type:* java.lang.Number

The maximum age of the skew protection cookie, in seconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#cookie_max_age_seconds Amplifygen3Environment#cookie_max_age_seconds}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

Whether skew protection is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_environment#status Amplifygen3Environment#status}

---

## Classes <a name="Classes" id="Classes"></a>

### Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference <a name="Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference;

new Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resetSamplingRate">resetSamplingRate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resetStatus">resetStatus</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetSamplingRate` <a name="resetSamplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resetSamplingRate"></a>

```java
public void resetSamplingRate()
```

##### `resetStatus` <a name="resetStatus" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.resetStatus"></a>

```java
public void resetStatus()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn">logGroupArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.samplingRateInput">samplingRateInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.statusInput">statusInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate">samplingRate</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.status">status</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `logGroupArn`<sup>Required</sup> <a name="logGroupArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```java
public java.lang.String getLogGroupArn();
```

- *Type:* java.lang.String

---

##### `samplingRateInput`<sup>Optional</sup> <a name="samplingRateInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.samplingRateInput"></a>

```java
public java.lang.Number getSamplingRateInput();
```

- *Type:* java.lang.Number

---

##### `statusInput`<sup>Optional</sup> <a name="statusInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.statusInput"></a>

```java
public java.lang.String getStatusInput();
```

- *Type:* java.lang.String

---

##### `samplingRate`<sup>Required</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```java
public java.lang.Number getSamplingRate();
```

- *Type:* java.lang.Number

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a>

---


### Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference <a name="Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference;

new Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.putCloudwatchLogsConfig">putCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.putS3Config">putS3Config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resetCloudwatchLogsConfig">resetCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resetS3Config">resetS3Config</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putCloudwatchLogsConfig` <a name="putCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.putCloudwatchLogsConfig"></a>

```java
public void putCloudwatchLogsConfig(Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.putCloudwatchLogsConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a>

---

##### `putS3Config` <a name="putS3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.putS3Config"></a>

```java
public void putS3Config(Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.putS3Config.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config</a>

---

##### `resetCloudwatchLogsConfig` <a name="resetCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resetCloudwatchLogsConfig"></a>

```java
public void resetCloudwatchLogsConfig()
```

##### `resetS3Config` <a name="resetS3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.resetS3Config"></a>

```java
public void resetS3Config()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.cloudwatchLogsConfig">cloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference">Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.s3Config">s3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference">Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.cloudwatchLogsConfigInput">cloudwatchLogsConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.s3ConfigInput">s3ConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig">Amplifygen3EnvironmentBackendDatabaseLogConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `cloudwatchLogsConfig`<sup>Required</sup> <a name="cloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.cloudwatchLogsConfig"></a>

```java
public Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference getCloudwatchLogsConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference">Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigOutputReference</a>

---

##### `s3Config`<sup>Required</sup> <a name="s3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.s3Config"></a>

```java
public Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference getS3Config();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference">Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference</a>

---

##### `cloudwatchLogsConfigInput`<sup>Optional</sup> <a name="cloudwatchLogsConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.cloudwatchLogsConfigInput"></a>

```java
public IResolvable|Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig getCloudwatchLogsConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a>

---

##### `s3ConfigInput`<sup>Optional</sup> <a name="s3ConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.s3ConfigInput"></a>

```java
public IResolvable|Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config getS3ConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3EnvironmentBackendDatabaseLogConfig getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig">Amplifygen3EnvironmentBackendDatabaseLogConfig</a>

---


### Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference <a name="Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference;

new Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resetBucketArn">resetBucketArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resetSamplingRate">resetSamplingRate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resetStatus">resetStatus</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetBucketArn` <a name="resetBucketArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resetBucketArn"></a>

```java
public void resetBucketArn()
```

##### `resetSamplingRate` <a name="resetSamplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resetSamplingRate"></a>

```java
public void resetSamplingRate()
```

##### `resetStatus` <a name="resetStatus" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.resetStatus"></a>

```java
public void resetStatus()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.bucketArnInput">bucketArnInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.samplingRateInput">samplingRateInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.statusInput">statusInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.bucketArn">bucketArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.samplingRate">samplingRate</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.status">status</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `bucketArnInput`<sup>Optional</sup> <a name="bucketArnInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.bucketArnInput"></a>

```java
public java.lang.String getBucketArnInput();
```

- *Type:* java.lang.String

---

##### `samplingRateInput`<sup>Optional</sup> <a name="samplingRateInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.samplingRateInput"></a>

```java
public java.lang.Number getSamplingRateInput();
```

- *Type:* java.lang.Number

---

##### `statusInput`<sup>Optional</sup> <a name="statusInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.statusInput"></a>

```java
public java.lang.String getStatusInput();
```

- *Type:* java.lang.String

---

##### `bucketArn`<sup>Required</sup> <a name="bucketArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.bucketArn"></a>

```java
public java.lang.String getBucketArn();
```

- *Type:* java.lang.String

---

##### `samplingRate`<sup>Required</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.samplingRate"></a>

```java
public java.lang.Number getSamplingRate();
```

- *Type:* java.lang.Number

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3ConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3EnvironmentBackendDatabaseLogConfigS3Config</a>

---


### Amplifygen3EnvironmentBackendDatabaseOutputReference <a name="Amplifygen3EnvironmentBackendDatabaseOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentBackendDatabaseOutputReference;

new Amplifygen3EnvironmentBackendDatabaseOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.resetBackupRetentionDays">resetBackupRetentionDays</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.resetMaxBackendCapacityUnits">resetMaxBackendCapacityUnits</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetBackupRetentionDays` <a name="resetBackupRetentionDays" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.resetBackupRetentionDays"></a>

```java
public void resetBackupRetentionDays()
```

##### `resetMaxBackendCapacityUnits` <a name="resetMaxBackendCapacityUnits" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.resetMaxBackendCapacityUnits"></a>

```java
public void resetMaxBackendCapacityUnits()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.backupRetentionDaysInput">backupRetentionDaysInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnitsInput">maxBackendCapacityUnitsInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.backupRetentionDays">backupRetentionDays</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnits">maxBackendCapacityUnits</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase">Amplifygen3EnvironmentBackendDatabase</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `backupRetentionDaysInput`<sup>Optional</sup> <a name="backupRetentionDaysInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.backupRetentionDaysInput"></a>

```java
public java.lang.Number getBackupRetentionDaysInput();
```

- *Type:* java.lang.Number

---

##### `maxBackendCapacityUnitsInput`<sup>Optional</sup> <a name="maxBackendCapacityUnitsInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnitsInput"></a>

```java
public java.lang.Number getMaxBackendCapacityUnitsInput();
```

- *Type:* java.lang.Number

---

##### `backupRetentionDays`<sup>Required</sup> <a name="backupRetentionDays" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.backupRetentionDays"></a>

```java
public java.lang.Number getBackupRetentionDays();
```

- *Type:* java.lang.Number

---

##### `maxBackendCapacityUnits`<sup>Required</sup> <a name="maxBackendCapacityUnits" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnits"></a>

```java
public java.lang.Number getMaxBackendCapacityUnits();
```

- *Type:* java.lang.Number

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3EnvironmentBackendDatabase getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase">Amplifygen3EnvironmentBackendDatabase</a>

---


### Amplifygen3EnvironmentBackendOutputReference <a name="Amplifygen3EnvironmentBackendOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentBackendOutputReference;

new Amplifygen3EnvironmentBackendOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.putDatabase">putDatabase</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.putDatabaseLogConfig">putDatabaseLogConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resetAuth">resetAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resetDatabase">resetDatabase</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resetDatabaseLogConfig">resetDatabaseLogConfig</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putDatabase` <a name="putDatabase" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.putDatabase"></a>

```java
public void putDatabase(Amplifygen3EnvironmentBackendDatabase value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.putDatabase.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase">Amplifygen3EnvironmentBackendDatabase</a>

---

##### `putDatabaseLogConfig` <a name="putDatabaseLogConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.putDatabaseLogConfig"></a>

```java
public void putDatabaseLogConfig(Amplifygen3EnvironmentBackendDatabaseLogConfig value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.putDatabaseLogConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig">Amplifygen3EnvironmentBackendDatabaseLogConfig</a>

---

##### `resetAuth` <a name="resetAuth" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resetAuth"></a>

```java
public void resetAuth()
```

##### `resetDatabase` <a name="resetDatabase" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resetDatabase"></a>

```java
public void resetDatabase()
```

##### `resetDatabaseLogConfig` <a name="resetDatabaseLogConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.resetDatabaseLogConfig"></a>

```java
public void resetDatabaseLogConfig()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.database">database</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference">Amplifygen3EnvironmentBackendDatabaseOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.databaseLogConfig">databaseLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference">Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.authInput">authInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.databaseInput">databaseInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase">Amplifygen3EnvironmentBackendDatabase</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.databaseLogConfigInput">databaseLogConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig">Amplifygen3EnvironmentBackendDatabaseLogConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.auth">auth</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend">Amplifygen3EnvironmentBackend</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `database`<sup>Required</sup> <a name="database" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.database"></a>

```java
public Amplifygen3EnvironmentBackendDatabaseOutputReference getDatabase();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseOutputReference">Amplifygen3EnvironmentBackendDatabaseOutputReference</a>

---

##### `databaseLogConfig`<sup>Required</sup> <a name="databaseLogConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.databaseLogConfig"></a>

```java
public Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference getDatabaseLogConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference">Amplifygen3EnvironmentBackendDatabaseLogConfigOutputReference</a>

---

##### `authInput`<sup>Optional</sup> <a name="authInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.authInput"></a>

```java
public java.lang.String getAuthInput();
```

- *Type:* java.lang.String

---

##### `databaseInput`<sup>Optional</sup> <a name="databaseInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.databaseInput"></a>

```java
public IResolvable|Amplifygen3EnvironmentBackendDatabase getDatabaseInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabase">Amplifygen3EnvironmentBackendDatabase</a>

---

##### `databaseLogConfigInput`<sup>Optional</sup> <a name="databaseLogConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.databaseLogConfigInput"></a>

```java
public IResolvable|Amplifygen3EnvironmentBackendDatabaseLogConfig getDatabaseLogConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendDatabaseLogConfig">Amplifygen3EnvironmentBackendDatabaseLogConfig</a>

---

##### `auth`<sup>Required</sup> <a name="auth" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.auth"></a>

```java
public java.lang.String getAuth();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackendOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3EnvironmentBackend getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentBackend">Amplifygen3EnvironmentBackend</a>

---


### Amplifygen3EnvironmentEnvironmentVariablesList <a name="Amplifygen3EnvironmentEnvironmentVariablesList" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentEnvironmentVariablesList;

new Amplifygen3EnvironmentEnvironmentVariablesList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.get"></a>

```java
public Amplifygen3EnvironmentEnvironmentVariablesOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables">Amplifygen3EnvironmentEnvironmentVariables</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesList.property.internalValue"></a>

```java
public IResolvable|java.util.List<Amplifygen3EnvironmentEnvironmentVariables> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables">Amplifygen3EnvironmentEnvironmentVariables</a>>

---


### Amplifygen3EnvironmentEnvironmentVariablesOutputReference <a name="Amplifygen3EnvironmentEnvironmentVariablesOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference;

new Amplifygen3EnvironmentEnvironmentVariablesOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetComment">resetComment</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetKey">resetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetScope">resetScope</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetType">resetType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetValue">resetValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetComment` <a name="resetComment" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetComment"></a>

```java
public void resetComment()
```

##### `resetKey` <a name="resetKey" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetKey"></a>

```java
public void resetKey()
```

##### `resetScope` <a name="resetScope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetScope"></a>

```java
public void resetScope()
```

##### `resetType` <a name="resetType" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetType"></a>

```java
public void resetType()
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.resetValue"></a>

```java
public void resetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.commentInput">commentInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.keyInput">keyInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.scopeInput">scopeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.typeInput">typeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.valueInput">valueInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.comment">comment</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.key">key</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.scope">scope</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.type">type</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.value">value</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables">Amplifygen3EnvironmentEnvironmentVariables</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `commentInput`<sup>Optional</sup> <a name="commentInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.commentInput"></a>

```java
public java.lang.String getCommentInput();
```

- *Type:* java.lang.String

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.keyInput"></a>

```java
public java.lang.String getKeyInput();
```

- *Type:* java.lang.String

---

##### `scopeInput`<sup>Optional</sup> <a name="scopeInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.scopeInput"></a>

```java
public java.lang.String getScopeInput();
```

- *Type:* java.lang.String

---

##### `typeInput`<sup>Optional</sup> <a name="typeInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.typeInput"></a>

```java
public java.lang.String getTypeInput();
```

- *Type:* java.lang.String

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.valueInput"></a>

```java
public java.lang.String getValueInput();
```

- *Type:* java.lang.String

---

##### `comment`<sup>Required</sup> <a name="comment" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.comment"></a>

```java
public java.lang.String getComment();
```

- *Type:* java.lang.String

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.scope"></a>

```java
public java.lang.String getScope();
```

- *Type:* java.lang.String

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.type"></a>

```java
public java.lang.String getType();
```

- *Type:* java.lang.String

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariablesOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3EnvironmentEnvironmentVariables getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentEnvironmentVariables">Amplifygen3EnvironmentEnvironmentVariables</a>

---


### Amplifygen3EnvironmentGradualRolloutConfigOutputReference <a name="Amplifygen3EnvironmentGradualRolloutConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference;

new Amplifygen3EnvironmentGradualRolloutConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.putPresetConfig">putPresetConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.resetPresetConfig">resetPresetConfig</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putPresetConfig` <a name="putPresetConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.putPresetConfig"></a>

```java
public void putPresetConfig(Amplifygen3EnvironmentGradualRolloutConfigPresetConfig value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.putPresetConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig">Amplifygen3EnvironmentGradualRolloutConfigPresetConfig</a>

---

##### `resetPresetConfig` <a name="resetPresetConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.resetPresetConfig"></a>

```java
public void resetPresetConfig()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.presetConfig">presetConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference">Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.presetConfigInput">presetConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig">Amplifygen3EnvironmentGradualRolloutConfigPresetConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig">Amplifygen3EnvironmentGradualRolloutConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `presetConfig`<sup>Required</sup> <a name="presetConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.presetConfig"></a>

```java
public Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference getPresetConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference">Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference</a>

---

##### `presetConfigInput`<sup>Optional</sup> <a name="presetConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.presetConfigInput"></a>

```java
public IResolvable|Amplifygen3EnvironmentGradualRolloutConfigPresetConfig getPresetConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig">Amplifygen3EnvironmentGradualRolloutConfigPresetConfig</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3EnvironmentGradualRolloutConfig getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfig">Amplifygen3EnvironmentGradualRolloutConfig</a>

---


### Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference <a name="Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference;

new Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.resetPreset">resetPreset</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetPreset` <a name="resetPreset" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.resetPreset"></a>

```java
public void resetPreset()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.presetInput">presetInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.preset">preset</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig">Amplifygen3EnvironmentGradualRolloutConfigPresetConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `presetInput`<sup>Optional</sup> <a name="presetInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.presetInput"></a>

```java
public java.lang.String getPresetInput();
```

- *Type:* java.lang.String

---

##### `preset`<sup>Required</sup> <a name="preset" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.preset"></a>

```java
public java.lang.String getPreset();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3EnvironmentGradualRolloutConfigPresetConfig getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentGradualRolloutConfigPresetConfig">Amplifygen3EnvironmentGradualRolloutConfigPresetConfig</a>

---


### Amplifygen3EnvironmentNetworkConfigOutputReference <a name="Amplifygen3EnvironmentNetworkConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentNetworkConfigOutputReference;

new Amplifygen3EnvironmentNetworkConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.resetBuildNetworkConnectorArn">resetBuildNetworkConnectorArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.resetComputeNetworkConnectorArn">resetComputeNetworkConnectorArn</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetBuildNetworkConnectorArn` <a name="resetBuildNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.resetBuildNetworkConnectorArn"></a>

```java
public void resetBuildNetworkConnectorArn()
```

##### `resetComputeNetworkConnectorArn` <a name="resetComputeNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.resetComputeNetworkConnectorArn"></a>

```java
public void resetComputeNetworkConnectorArn()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArnInput">buildNetworkConnectorArnInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArnInput">computeNetworkConnectorArnInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArn">buildNetworkConnectorArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArn">computeNetworkConnectorArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig">Amplifygen3EnvironmentNetworkConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `buildNetworkConnectorArnInput`<sup>Optional</sup> <a name="buildNetworkConnectorArnInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArnInput"></a>

```java
public java.lang.String getBuildNetworkConnectorArnInput();
```

- *Type:* java.lang.String

---

##### `computeNetworkConnectorArnInput`<sup>Optional</sup> <a name="computeNetworkConnectorArnInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArnInput"></a>

```java
public java.lang.String getComputeNetworkConnectorArnInput();
```

- *Type:* java.lang.String

---

##### `buildNetworkConnectorArn`<sup>Required</sup> <a name="buildNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArn"></a>

```java
public java.lang.String getBuildNetworkConnectorArn();
```

- *Type:* java.lang.String

---

##### `computeNetworkConnectorArn`<sup>Required</sup> <a name="computeNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArn"></a>

```java
public java.lang.String getComputeNetworkConnectorArn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3EnvironmentNetworkConfig getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentNetworkConfig">Amplifygen3EnvironmentNetworkConfig</a>

---


### Amplifygen3EnvironmentSourceConfigGitSourceOutputReference <a name="Amplifygen3EnvironmentSourceConfigGitSourceOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference;

new Amplifygen3EnvironmentSourceConfigGitSourceOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.resetBranchMatchPatterns">resetBranchMatchPatterns</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.resetDeploymentTriggerEvents">resetDeploymentTriggerEvents</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetBranchMatchPatterns` <a name="resetBranchMatchPatterns" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.resetBranchMatchPatterns"></a>

```java
public void resetBranchMatchPatterns()
```

##### `resetDeploymentTriggerEvents` <a name="resetDeploymentTriggerEvents" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.resetDeploymentTriggerEvents"></a>

```java
public void resetDeploymentTriggerEvents()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatternsInput">branchMatchPatternsInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEventsInput">deploymentTriggerEventsInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatterns">branchMatchPatterns</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEvents">deploymentTriggerEvents</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource">Amplifygen3EnvironmentSourceConfigGitSource</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `branchMatchPatternsInput`<sup>Optional</sup> <a name="branchMatchPatternsInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatternsInput"></a>

```java
public java.util.List<java.lang.String> getBranchMatchPatternsInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `deploymentTriggerEventsInput`<sup>Optional</sup> <a name="deploymentTriggerEventsInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEventsInput"></a>

```java
public java.util.List<java.lang.String> getDeploymentTriggerEventsInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `branchMatchPatterns`<sup>Required</sup> <a name="branchMatchPatterns" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatterns"></a>

```java
public java.util.List<java.lang.String> getBranchMatchPatterns();
```

- *Type:* java.util.List<java.lang.String>

---

##### `deploymentTriggerEvents`<sup>Required</sup> <a name="deploymentTriggerEvents" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEvents"></a>

```java
public java.util.List<java.lang.String> getDeploymentTriggerEvents();
```

- *Type:* java.util.List<java.lang.String>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3EnvironmentSourceConfigGitSource getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource">Amplifygen3EnvironmentSourceConfigGitSource</a>

---


### Amplifygen3EnvironmentSourceConfigOutputReference <a name="Amplifygen3EnvironmentSourceConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentSourceConfigOutputReference;

new Amplifygen3EnvironmentSourceConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.putGitSource">putGitSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.resetGitSource">resetGitSource</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putGitSource` <a name="putGitSource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.putGitSource"></a>

```java
public void putGitSource(Amplifygen3EnvironmentSourceConfigGitSource value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.putGitSource.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource">Amplifygen3EnvironmentSourceConfigGitSource</a>

---

##### `resetGitSource` <a name="resetGitSource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.resetGitSource"></a>

```java
public void resetGitSource()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.gitSource">gitSource</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference">Amplifygen3EnvironmentSourceConfigGitSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.gitSourceInput">gitSourceInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource">Amplifygen3EnvironmentSourceConfigGitSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig">Amplifygen3EnvironmentSourceConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `gitSource`<sup>Required</sup> <a name="gitSource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.gitSource"></a>

```java
public Amplifygen3EnvironmentSourceConfigGitSourceOutputReference getGitSource();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSourceOutputReference">Amplifygen3EnvironmentSourceConfigGitSourceOutputReference</a>

---

##### `gitSourceInput`<sup>Optional</sup> <a name="gitSourceInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.gitSourceInput"></a>

```java
public IResolvable|Amplifygen3EnvironmentSourceConfigGitSource getGitSourceInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigGitSource">Amplifygen3EnvironmentSourceConfigGitSource</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3EnvironmentSourceConfig getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentSourceConfig">Amplifygen3EnvironmentSourceConfig</a>

---


### Amplifygen3EnvironmentTagsList <a name="Amplifygen3EnvironmentTagsList" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentTagsList;

new Amplifygen3EnvironmentTagsList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.get"></a>

```java
public Amplifygen3EnvironmentTagsOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags">Amplifygen3EnvironmentTags</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsList.property.internalValue"></a>

```java
public IResolvable|java.util.List<Amplifygen3EnvironmentTags> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags">Amplifygen3EnvironmentTags</a>>

---


### Amplifygen3EnvironmentTagsOutputReference <a name="Amplifygen3EnvironmentTagsOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentTagsOutputReference;

new Amplifygen3EnvironmentTagsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.resetKey">resetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.resetValue">resetValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetKey` <a name="resetKey" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.resetKey"></a>

```java
public void resetKey()
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.resetValue"></a>

```java
public void resetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.keyInput">keyInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.valueInput">valueInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.key">key</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.value">value</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags">Amplifygen3EnvironmentTags</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.keyInput"></a>

```java
public java.lang.String getKeyInput();
```

- *Type:* java.lang.String

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.valueInput"></a>

```java
public java.lang.String getValueInput();
```

- *Type:* java.lang.String

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTagsOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3EnvironmentTags getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentTags">Amplifygen3EnvironmentTags</a>

---


### Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference <a name="Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference;

new Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetLogGroupArn">resetLogGroupArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetSamplingRate">resetSamplingRate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetScope">resetScope</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetStatus">resetStatus</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetLogGroupArn` <a name="resetLogGroupArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetLogGroupArn"></a>

```java
public void resetLogGroupArn()
```

##### `resetSamplingRate` <a name="resetSamplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetSamplingRate"></a>

```java
public void resetSamplingRate()
```

##### `resetScope` <a name="resetScope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetScope"></a>

```java
public void resetScope()
```

##### `resetStatus` <a name="resetStatus" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetStatus"></a>

```java
public void resetStatus()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArnInput">logGroupArnInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRateInput">samplingRateInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scopeInput">scopeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.statusInput">statusInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArn">logGroupArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRate">samplingRate</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scope">scope</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.status">status</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `logGroupArnInput`<sup>Optional</sup> <a name="logGroupArnInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArnInput"></a>

```java
public java.lang.String getLogGroupArnInput();
```

- *Type:* java.lang.String

---

##### `samplingRateInput`<sup>Optional</sup> <a name="samplingRateInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRateInput"></a>

```java
public java.lang.Number getSamplingRateInput();
```

- *Type:* java.lang.Number

---

##### `scopeInput`<sup>Optional</sup> <a name="scopeInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scopeInput"></a>

```java
public java.lang.String getScopeInput();
```

- *Type:* java.lang.String

---

##### `statusInput`<sup>Optional</sup> <a name="statusInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.statusInput"></a>

```java
public java.lang.String getStatusInput();
```

- *Type:* java.lang.String

---

##### `logGroupArn`<sup>Required</sup> <a name="logGroupArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```java
public java.lang.String getLogGroupArn();
```

- *Type:* java.lang.String

---

##### `samplingRate`<sup>Required</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```java
public java.lang.Number getSamplingRate();
```

- *Type:* java.lang.Number

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scope"></a>

```java
public java.lang.String getScope();
```

- *Type:* java.lang.String

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig</a>

---


### Amplifygen3EnvironmentWafLogConfigsList <a name="Amplifygen3EnvironmentWafLogConfigsList" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentWafLogConfigsList;

new Amplifygen3EnvironmentWafLogConfigsList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.get"></a>

```java
public Amplifygen3EnvironmentWafLogConfigsOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs">Amplifygen3EnvironmentWafLogConfigs</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsList.property.internalValue"></a>

```java
public IResolvable|java.util.List<Amplifygen3EnvironmentWafLogConfigs> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs">Amplifygen3EnvironmentWafLogConfigs</a>>

---


### Amplifygen3EnvironmentWafLogConfigsOutputReference <a name="Amplifygen3EnvironmentWafLogConfigsOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentWafLogConfigsOutputReference;

new Amplifygen3EnvironmentWafLogConfigsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.putCloudwatchLogsConfig">putCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.putS3Config">putS3Config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.resetCloudwatchLogsConfig">resetCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.resetS3Config">resetS3Config</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putCloudwatchLogsConfig` <a name="putCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.putCloudwatchLogsConfig"></a>

```java
public void putCloudwatchLogsConfig(Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.putCloudwatchLogsConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig</a>

---

##### `putS3Config` <a name="putS3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.putS3Config"></a>

```java
public void putS3Config(Amplifygen3EnvironmentWafLogConfigsS3Config value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.putS3Config.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config">Amplifygen3EnvironmentWafLogConfigsS3Config</a>

---

##### `resetCloudwatchLogsConfig` <a name="resetCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.resetCloudwatchLogsConfig"></a>

```java
public void resetCloudwatchLogsConfig()
```

##### `resetS3Config` <a name="resetS3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.resetS3Config"></a>

```java
public void resetS3Config()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfig">cloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference">Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.s3Config">s3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference">Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfigInput">cloudwatchLogsConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.s3ConfigInput">s3ConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config">Amplifygen3EnvironmentWafLogConfigsS3Config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs">Amplifygen3EnvironmentWafLogConfigs</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `cloudwatchLogsConfig`<sup>Required</sup> <a name="cloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfig"></a>

```java
public Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference getCloudwatchLogsConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference">Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference</a>

---

##### `s3Config`<sup>Required</sup> <a name="s3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.s3Config"></a>

```java
public Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference getS3Config();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference">Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference</a>

---

##### `cloudwatchLogsConfigInput`<sup>Optional</sup> <a name="cloudwatchLogsConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfigInput"></a>

```java
public IResolvable|Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig getCloudwatchLogsConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3EnvironmentWafLogConfigsCloudwatchLogsConfig</a>

---

##### `s3ConfigInput`<sup>Optional</sup> <a name="s3ConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.s3ConfigInput"></a>

```java
public IResolvable|Amplifygen3EnvironmentWafLogConfigsS3Config getS3ConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config">Amplifygen3EnvironmentWafLogConfigsS3Config</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3EnvironmentWafLogConfigs getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigs">Amplifygen3EnvironmentWafLogConfigs</a>

---


### Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference <a name="Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference;

new Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resetBucketArn">resetBucketArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resetSamplingRate">resetSamplingRate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resetScope">resetScope</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resetStatus">resetStatus</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetBucketArn` <a name="resetBucketArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resetBucketArn"></a>

```java
public void resetBucketArn()
```

##### `resetSamplingRate` <a name="resetSamplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resetSamplingRate"></a>

```java
public void resetSamplingRate()
```

##### `resetScope` <a name="resetScope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resetScope"></a>

```java
public void resetScope()
```

##### `resetStatus` <a name="resetStatus" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.resetStatus"></a>

```java
public void resetStatus()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArnInput">bucketArnInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRateInput">samplingRateInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.scopeInput">scopeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.statusInput">statusInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArn">bucketArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRate">samplingRate</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.scope">scope</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.status">status</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config">Amplifygen3EnvironmentWafLogConfigsS3Config</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `bucketArnInput`<sup>Optional</sup> <a name="bucketArnInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArnInput"></a>

```java
public java.lang.String getBucketArnInput();
```

- *Type:* java.lang.String

---

##### `samplingRateInput`<sup>Optional</sup> <a name="samplingRateInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRateInput"></a>

```java
public java.lang.Number getSamplingRateInput();
```

- *Type:* java.lang.Number

---

##### `scopeInput`<sup>Optional</sup> <a name="scopeInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.scopeInput"></a>

```java
public java.lang.String getScopeInput();
```

- *Type:* java.lang.String

---

##### `statusInput`<sup>Optional</sup> <a name="statusInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.statusInput"></a>

```java
public java.lang.String getStatusInput();
```

- *Type:* java.lang.String

---

##### `bucketArn`<sup>Required</sup> <a name="bucketArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArn"></a>

```java
public java.lang.String getBucketArn();
```

- *Type:* java.lang.String

---

##### `samplingRate`<sup>Required</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRate"></a>

```java
public java.lang.Number getSamplingRate();
```

- *Type:* java.lang.Number

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.scope"></a>

```java
public java.lang.String getScope();
```

- *Type:* java.lang.String

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3ConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3EnvironmentWafLogConfigsS3Config getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWafLogConfigsS3Config">Amplifygen3EnvironmentWafLogConfigsS3Config</a>

---


### Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference <a name="Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference;

new Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resetSamplingRate">resetSamplingRate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resetStatus">resetStatus</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetSamplingRate` <a name="resetSamplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resetSamplingRate"></a>

```java
public void resetSamplingRate()
```

##### `resetStatus` <a name="resetStatus" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resetStatus"></a>

```java
public void resetStatus()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn">logGroupArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRateInput">samplingRateInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.statusInput">statusInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate">samplingRate</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.status">status</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `logGroupArn`<sup>Required</sup> <a name="logGroupArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```java
public java.lang.String getLogGroupArn();
```

- *Type:* java.lang.String

---

##### `samplingRateInput`<sup>Optional</sup> <a name="samplingRateInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRateInput"></a>

```java
public java.lang.Number getSamplingRateInput();
```

- *Type:* java.lang.Number

---

##### `statusInput`<sup>Optional</sup> <a name="statusInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.statusInput"></a>

```java
public java.lang.String getStatusInput();
```

- *Type:* java.lang.String

---

##### `samplingRate`<sup>Required</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```java
public java.lang.Number getSamplingRate();
```

- *Type:* java.lang.Number

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

---


### Amplifygen3EnvironmentWebAccessLogConfigOutputReference <a name="Amplifygen3EnvironmentWebAccessLogConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference;

new Amplifygen3EnvironmentWebAccessLogConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.putCloudwatchLogsConfig">putCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.putS3Config">putS3Config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.resetCloudwatchLogsConfig">resetCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.resetS3Config">resetS3Config</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putCloudwatchLogsConfig` <a name="putCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.putCloudwatchLogsConfig"></a>

```java
public void putCloudwatchLogsConfig(Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.putCloudwatchLogsConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

---

##### `putS3Config` <a name="putS3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.putS3Config"></a>

```java
public void putS3Config(Amplifygen3EnvironmentWebAccessLogConfigS3Config value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.putS3Config.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config">Amplifygen3EnvironmentWebAccessLogConfigS3Config</a>

---

##### `resetCloudwatchLogsConfig` <a name="resetCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.resetCloudwatchLogsConfig"></a>

```java
public void resetCloudwatchLogsConfig()
```

##### `resetS3Config` <a name="resetS3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.resetS3Config"></a>

```java
public void resetS3Config()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfig">cloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference">Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.s3Config">s3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference">Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfigInput">cloudwatchLogsConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.s3ConfigInput">s3ConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config">Amplifygen3EnvironmentWebAccessLogConfigS3Config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig">Amplifygen3EnvironmentWebAccessLogConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `cloudwatchLogsConfig`<sup>Required</sup> <a name="cloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfig"></a>

```java
public Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference getCloudwatchLogsConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference">Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference</a>

---

##### `s3Config`<sup>Required</sup> <a name="s3Config" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.s3Config"></a>

```java
public Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference getS3Config();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference">Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference</a>

---

##### `cloudwatchLogsConfigInput`<sup>Optional</sup> <a name="cloudwatchLogsConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfigInput"></a>

```java
public IResolvable|Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig getCloudwatchLogsConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3EnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

---

##### `s3ConfigInput`<sup>Optional</sup> <a name="s3ConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.s3ConfigInput"></a>

```java
public IResolvable|Amplifygen3EnvironmentWebAccessLogConfigS3Config getS3ConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config">Amplifygen3EnvironmentWebAccessLogConfigS3Config</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3EnvironmentWebAccessLogConfig getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig">Amplifygen3EnvironmentWebAccessLogConfig</a>

---


### Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference <a name="Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference;

new Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resetBucketArn">resetBucketArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resetSamplingRate">resetSamplingRate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resetStatus">resetStatus</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetBucketArn` <a name="resetBucketArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resetBucketArn"></a>

```java
public void resetBucketArn()
```

##### `resetSamplingRate` <a name="resetSamplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resetSamplingRate"></a>

```java
public void resetSamplingRate()
```

##### `resetStatus` <a name="resetStatus" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.resetStatus"></a>

```java
public void resetStatus()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArnInput">bucketArnInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRateInput">samplingRateInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.statusInput">statusInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArn">bucketArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRate">samplingRate</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.status">status</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config">Amplifygen3EnvironmentWebAccessLogConfigS3Config</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `bucketArnInput`<sup>Optional</sup> <a name="bucketArnInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArnInput"></a>

```java
public java.lang.String getBucketArnInput();
```

- *Type:* java.lang.String

---

##### `samplingRateInput`<sup>Optional</sup> <a name="samplingRateInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRateInput"></a>

```java
public java.lang.Number getSamplingRateInput();
```

- *Type:* java.lang.Number

---

##### `statusInput`<sup>Optional</sup> <a name="statusInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.statusInput"></a>

```java
public java.lang.String getStatusInput();
```

- *Type:* java.lang.String

---

##### `bucketArn`<sup>Required</sup> <a name="bucketArn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArn"></a>

```java
public java.lang.String getBucketArn();
```

- *Type:* java.lang.String

---

##### `samplingRate`<sup>Required</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRate"></a>

```java
public java.lang.Number getSamplingRate();
```

- *Type:* java.lang.Number

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3ConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3EnvironmentWebAccessLogConfigS3Config getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigS3Config">Amplifygen3EnvironmentWebAccessLogConfigS3Config</a>

---


### Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference <a name="Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference;

new Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.resetRoutingMode">resetRoutingMode</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetRoutingMode` <a name="resetRoutingMode" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.resetRoutingMode"></a>

```java
public void resetRoutingMode()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.routingModeInput">routingModeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.routingMode">routingMode</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig">Amplifygen3EnvironmentWebEnvironmentAliasConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `routingModeInput`<sup>Optional</sup> <a name="routingModeInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.routingModeInput"></a>

```java
public java.lang.String getRoutingModeInput();
```

- *Type:* java.lang.String

---

##### `routingMode`<sup>Required</sup> <a name="routingMode" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.routingMode"></a>

```java
public java.lang.String getRoutingMode();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3EnvironmentWebEnvironmentAliasConfig getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig">Amplifygen3EnvironmentWebEnvironmentAliasConfig</a>

---


### Amplifygen3EnvironmentWebOutputReference <a name="Amplifygen3EnvironmentWebOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentWebOutputReference;

new Amplifygen3EnvironmentWebOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putAccessLogConfig">putAccessLogConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putEnvironmentAliasConfig">putEnvironmentAliasConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putSkewProtectionConfig">putSkewProtectionConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resetAccessLogConfig">resetAccessLogConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resetEnvironmentAliasConfig">resetEnvironmentAliasConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resetSkewProtectionConfig">resetSkewProtectionConfig</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putAccessLogConfig` <a name="putAccessLogConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putAccessLogConfig"></a>

```java
public void putAccessLogConfig(Amplifygen3EnvironmentWebAccessLogConfig value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putAccessLogConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig">Amplifygen3EnvironmentWebAccessLogConfig</a>

---

##### `putEnvironmentAliasConfig` <a name="putEnvironmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putEnvironmentAliasConfig"></a>

```java
public void putEnvironmentAliasConfig(Amplifygen3EnvironmentWebEnvironmentAliasConfig value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putEnvironmentAliasConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig">Amplifygen3EnvironmentWebEnvironmentAliasConfig</a>

---

##### `putSkewProtectionConfig` <a name="putSkewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putSkewProtectionConfig"></a>

```java
public void putSkewProtectionConfig(Amplifygen3EnvironmentWebSkewProtectionConfig value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.putSkewProtectionConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig">Amplifygen3EnvironmentWebSkewProtectionConfig</a>

---

##### `resetAccessLogConfig` <a name="resetAccessLogConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resetAccessLogConfig"></a>

```java
public void resetAccessLogConfig()
```

##### `resetEnvironmentAliasConfig` <a name="resetEnvironmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resetEnvironmentAliasConfig"></a>

```java
public void resetEnvironmentAliasConfig()
```

##### `resetSkewProtectionConfig` <a name="resetSkewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.resetSkewProtectionConfig"></a>

```java
public void resetSkewProtectionConfig()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.accessLogConfig">accessLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference">Amplifygen3EnvironmentWebAccessLogConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.environmentAliasConfig">environmentAliasConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference">Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.skewProtectionConfig">skewProtectionConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference">Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.accessLogConfigInput">accessLogConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig">Amplifygen3EnvironmentWebAccessLogConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.environmentAliasConfigInput">environmentAliasConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig">Amplifygen3EnvironmentWebEnvironmentAliasConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.skewProtectionConfigInput">skewProtectionConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig">Amplifygen3EnvironmentWebSkewProtectionConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb">Amplifygen3EnvironmentWeb</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `accessLogConfig`<sup>Required</sup> <a name="accessLogConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.accessLogConfig"></a>

```java
public Amplifygen3EnvironmentWebAccessLogConfigOutputReference getAccessLogConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfigOutputReference">Amplifygen3EnvironmentWebAccessLogConfigOutputReference</a>

---

##### `environmentAliasConfig`<sup>Required</sup> <a name="environmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.environmentAliasConfig"></a>

```java
public Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference getEnvironmentAliasConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference">Amplifygen3EnvironmentWebEnvironmentAliasConfigOutputReference</a>

---

##### `skewProtectionConfig`<sup>Required</sup> <a name="skewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.skewProtectionConfig"></a>

```java
public Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference getSkewProtectionConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference">Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference</a>

---

##### `accessLogConfigInput`<sup>Optional</sup> <a name="accessLogConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.accessLogConfigInput"></a>

```java
public IResolvable|Amplifygen3EnvironmentWebAccessLogConfig getAccessLogConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebAccessLogConfig">Amplifygen3EnvironmentWebAccessLogConfig</a>

---

##### `environmentAliasConfigInput`<sup>Optional</sup> <a name="environmentAliasConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.environmentAliasConfigInput"></a>

```java
public IResolvable|Amplifygen3EnvironmentWebEnvironmentAliasConfig getEnvironmentAliasConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebEnvironmentAliasConfig">Amplifygen3EnvironmentWebEnvironmentAliasConfig</a>

---

##### `skewProtectionConfigInput`<sup>Optional</sup> <a name="skewProtectionConfigInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.skewProtectionConfigInput"></a>

```java
public IResolvable|Amplifygen3EnvironmentWebSkewProtectionConfig getSkewProtectionConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig">Amplifygen3EnvironmentWebSkewProtectionConfig</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3EnvironmentWeb getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWeb">Amplifygen3EnvironmentWeb</a>

---


### Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference <a name="Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference;

new Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resetCookieMaxAgeSeconds">resetCookieMaxAgeSeconds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resetStatus">resetStatus</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetCookieMaxAgeSeconds` <a name="resetCookieMaxAgeSeconds" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resetCookieMaxAgeSeconds"></a>

```java
public void resetCookieMaxAgeSeconds()
```

##### `resetStatus` <a name="resetStatus" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.resetStatus"></a>

```java
public void resetStatus()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSecondsInput">cookieMaxAgeSecondsInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.statusInput">statusInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSeconds">cookieMaxAgeSeconds</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.status">status</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig">Amplifygen3EnvironmentWebSkewProtectionConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `cookieMaxAgeSecondsInput`<sup>Optional</sup> <a name="cookieMaxAgeSecondsInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSecondsInput"></a>

```java
public java.lang.Number getCookieMaxAgeSecondsInput();
```

- *Type:* java.lang.Number

---

##### `statusInput`<sup>Optional</sup> <a name="statusInput" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.statusInput"></a>

```java
public java.lang.String getStatusInput();
```

- *Type:* java.lang.String

---

##### `cookieMaxAgeSeconds`<sup>Required</sup> <a name="cookieMaxAgeSeconds" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSeconds"></a>

```java
public java.lang.Number getCookieMaxAgeSeconds();
```

- *Type:* java.lang.Number

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3EnvironmentWebSkewProtectionConfig getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3Environment.Amplifygen3EnvironmentWebSkewProtectionConfig">Amplifygen3EnvironmentWebSkewProtectionConfig</a>

---



