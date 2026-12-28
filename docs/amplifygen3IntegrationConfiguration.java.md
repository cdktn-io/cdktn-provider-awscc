# `amplifygen3IntegrationConfiguration` Submodule <a name="`amplifygen3IntegrationConfiguration` Submodule" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### Amplifygen3IntegrationConfiguration <a name="Amplifygen3IntegrationConfiguration" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration | awscc_amplifygen3_integration_configuration}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_integration_configuration.Amplifygen3IntegrationConfiguration;

Amplifygen3IntegrationConfiguration.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .integrationName(java.lang.String)
    .integrationTypeId(java.lang.String)
//  .environmentVariables(IResolvable|java.util.List<Amplifygen3IntegrationConfigurationEnvironmentVariables>)
//  .resourceConfiguration(Amplifygen3IntegrationConfigurationResourceConfiguration)
//  .tags(IResolvable|java.util.List<Amplifygen3IntegrationConfigurationTags>)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.integrationName">integrationName</a></code> | <code>java.lang.String</code> | The name of the integration configuration. The name must be unique within the account and Region. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.integrationTypeId">integrationTypeId</a></code> | <code>java.lang.String</code> | The integration type, from the catalog that ListIntegrationTypes returns: aws:s3:bucket, aws:dsql:cluster, aws:bedrock:model or custom. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.environmentVariables">environmentVariables</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>></code> | The environment variables the integration provides to connected apps. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.resourceConfiguration">resourceConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a></code> | The resource the integration targets. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.tags">tags</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>></code> | The tags to apply to the integration configuration. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `integrationName`<sup>Required</sup> <a name="integrationName" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.integrationName"></a>

- *Type:* java.lang.String

The name of the integration configuration. The name must be unique within the account and Region.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#integration_name | Amplifygen3IntegrationConfiguration#integration_name}

---

##### `integrationTypeId`<sup>Required</sup> <a name="integrationTypeId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.integrationTypeId"></a>

- *Type:* java.lang.String

The integration type, from the catalog that ListIntegrationTypes returns: aws:s3:bucket, aws:dsql:cluster, aws:bedrock:model or custom.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#integration_type_id | Amplifygen3IntegrationConfiguration#integration_type_id}

---

##### `environmentVariables`<sup>Optional</sup> <a name="environmentVariables" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.environmentVariables"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>>

The environment variables the integration provides to connected apps.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#environment_variables | Amplifygen3IntegrationConfiguration#environment_variables}

---

##### `resourceConfiguration`<sup>Optional</sup> <a name="resourceConfiguration" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.resourceConfiguration"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a>

The resource the integration targets.

The Amazon S3, Aurora DSQL and custom targets cannot be changed after creation; the Amazon Bedrock target can.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#resource_configuration | Amplifygen3IntegrationConfiguration#resource_configuration}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.Initializer.parameter.tags"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>>

The tags to apply to the integration configuration.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#tags | Amplifygen3IntegrationConfiguration#tags}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putEnvironmentVariables">putEnvironmentVariables</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putResourceConfiguration">putResourceConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putTags">putTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetEnvironmentVariables">resetEnvironmentVariables</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetResourceConfiguration">resetResourceConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetTags">resetTags</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putEnvironmentVariables` <a name="putEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putEnvironmentVariables"></a>

```java
public void putEnvironmentVariables(IResolvable|java.util.List<Amplifygen3IntegrationConfigurationEnvironmentVariables> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putEnvironmentVariables.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>>

---

##### `putResourceConfiguration` <a name="putResourceConfiguration" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putResourceConfiguration"></a>

```java
public void putResourceConfiguration(Amplifygen3IntegrationConfigurationResourceConfiguration value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putResourceConfiguration.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a>

---

##### `putTags` <a name="putTags" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putTags"></a>

```java
public void putTags(IResolvable|java.util.List<Amplifygen3IntegrationConfigurationTags> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.putTags.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>>

---

##### `resetEnvironmentVariables` <a name="resetEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetEnvironmentVariables"></a>

```java
public void resetEnvironmentVariables()
```

##### `resetResourceConfiguration` <a name="resetResourceConfiguration" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetResourceConfiguration"></a>

```java
public void resetResourceConfiguration()
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.resetTags"></a>

```java
public void resetTags()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a Amplifygen3IntegrationConfiguration resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isConstruct"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_integration_configuration.Amplifygen3IntegrationConfiguration;

Amplifygen3IntegrationConfiguration.isConstruct(java.lang.Object x)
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

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isTerraformElement"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_integration_configuration.Amplifygen3IntegrationConfiguration;

Amplifygen3IntegrationConfiguration.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isTerraformResource"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_integration_configuration.Amplifygen3IntegrationConfiguration;

Amplifygen3IntegrationConfiguration.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.generateConfigForImport"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_integration_configuration.Amplifygen3IntegrationConfiguration;

Amplifygen3IntegrationConfiguration.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),Amplifygen3IntegrationConfiguration.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a Amplifygen3IntegrationConfiguration resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the Amplifygen3IntegrationConfiguration to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing Amplifygen3IntegrationConfiguration that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the Amplifygen3IntegrationConfiguration to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.createdAt">createdAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.environmentVariables">environmentVariables</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList">Amplifygen3IntegrationConfigurationEnvironmentVariablesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationArn">integrationArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.resourceConfiguration">resourceConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList">Amplifygen3IntegrationConfigurationTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.environmentVariablesInput">environmentVariablesInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationNameInput">integrationNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationTypeIdInput">integrationTypeIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.resourceConfigurationInput">resourceConfigurationInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.tagsInput">tagsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationName">integrationName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationTypeId">integrationTypeId</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.createdAt"></a>

```java
public java.lang.String getCreatedAt();
```

- *Type:* java.lang.String

---

##### `environmentVariables`<sup>Required</sup> <a name="environmentVariables" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.environmentVariables"></a>

```java
public Amplifygen3IntegrationConfigurationEnvironmentVariablesList getEnvironmentVariables();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList">Amplifygen3IntegrationConfigurationEnvironmentVariablesList</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `integrationArn`<sup>Required</sup> <a name="integrationArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationArn"></a>

```java
public java.lang.String getIntegrationArn();
```

- *Type:* java.lang.String

---

##### `resourceConfiguration`<sup>Required</sup> <a name="resourceConfiguration" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.resourceConfiguration"></a>

```java
public Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference getResourceConfiguration();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference</a>

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.tags"></a>

```java
public Amplifygen3IntegrationConfigurationTagsList getTags();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList">Amplifygen3IntegrationConfigurationTagsList</a>

---

##### `environmentVariablesInput`<sup>Optional</sup> <a name="environmentVariablesInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.environmentVariablesInput"></a>

```java
public IResolvable|java.util.List<Amplifygen3IntegrationConfigurationEnvironmentVariables> getEnvironmentVariablesInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>>

---

##### `integrationNameInput`<sup>Optional</sup> <a name="integrationNameInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationNameInput"></a>

```java
public java.lang.String getIntegrationNameInput();
```

- *Type:* java.lang.String

---

##### `integrationTypeIdInput`<sup>Optional</sup> <a name="integrationTypeIdInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationTypeIdInput"></a>

```java
public java.lang.String getIntegrationTypeIdInput();
```

- *Type:* java.lang.String

---

##### `resourceConfigurationInput`<sup>Optional</sup> <a name="resourceConfigurationInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.resourceConfigurationInput"></a>

```java
public IResolvable|Amplifygen3IntegrationConfigurationResourceConfiguration getResourceConfigurationInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a>

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.tagsInput"></a>

```java
public IResolvable|java.util.List<Amplifygen3IntegrationConfigurationTags> getTagsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>>

---

##### `integrationName`<sup>Required</sup> <a name="integrationName" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationName"></a>

```java
public java.lang.String getIntegrationName();
```

- *Type:* java.lang.String

---

##### `integrationTypeId`<sup>Required</sup> <a name="integrationTypeId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.integrationTypeId"></a>

```java
public java.lang.String getIntegrationTypeId();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfiguration.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### Amplifygen3IntegrationConfigurationConfig <a name="Amplifygen3IntegrationConfigurationConfig" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_integration_configuration.Amplifygen3IntegrationConfigurationConfig;

Amplifygen3IntegrationConfigurationConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .integrationName(java.lang.String)
    .integrationTypeId(java.lang.String)
//  .environmentVariables(IResolvable|java.util.List<Amplifygen3IntegrationConfigurationEnvironmentVariables>)
//  .resourceConfiguration(Amplifygen3IntegrationConfigurationResourceConfiguration)
//  .tags(IResolvable|java.util.List<Amplifygen3IntegrationConfigurationTags>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.integrationName">integrationName</a></code> | <code>java.lang.String</code> | The name of the integration configuration. The name must be unique within the account and Region. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.integrationTypeId">integrationTypeId</a></code> | <code>java.lang.String</code> | The integration type, from the catalog that ListIntegrationTypes returns: aws:s3:bucket, aws:dsql:cluster, aws:bedrock:model or custom. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.environmentVariables">environmentVariables</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>></code> | The environment variables the integration provides to connected apps. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.resourceConfiguration">resourceConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a></code> | The resource the integration targets. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.tags">tags</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>></code> | The tags to apply to the integration configuration. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `integrationName`<sup>Required</sup> <a name="integrationName" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.integrationName"></a>

```java
public java.lang.String getIntegrationName();
```

- *Type:* java.lang.String

The name of the integration configuration. The name must be unique within the account and Region.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#integration_name | Amplifygen3IntegrationConfiguration#integration_name}

---

##### `integrationTypeId`<sup>Required</sup> <a name="integrationTypeId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.integrationTypeId"></a>

```java
public java.lang.String getIntegrationTypeId();
```

- *Type:* java.lang.String

The integration type, from the catalog that ListIntegrationTypes returns: aws:s3:bucket, aws:dsql:cluster, aws:bedrock:model or custom.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#integration_type_id | Amplifygen3IntegrationConfiguration#integration_type_id}

---

##### `environmentVariables`<sup>Optional</sup> <a name="environmentVariables" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.environmentVariables"></a>

```java
public IResolvable|java.util.List<Amplifygen3IntegrationConfigurationEnvironmentVariables> getEnvironmentVariables();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>>

The environment variables the integration provides to connected apps.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#environment_variables | Amplifygen3IntegrationConfiguration#environment_variables}

---

##### `resourceConfiguration`<sup>Optional</sup> <a name="resourceConfiguration" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.resourceConfiguration"></a>

```java
public Amplifygen3IntegrationConfigurationResourceConfiguration getResourceConfiguration();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a>

The resource the integration targets.

The Amazon S3, Aurora DSQL and custom targets cannot be changed after creation; the Amazon Bedrock target can.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#resource_configuration | Amplifygen3IntegrationConfiguration#resource_configuration}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationConfig.property.tags"></a>

```java
public IResolvable|java.util.List<Amplifygen3IntegrationConfigurationTags> getTags();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>>

The tags to apply to the integration configuration.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#tags | Amplifygen3IntegrationConfiguration#tags}

---

### Amplifygen3IntegrationConfigurationEnvironmentVariables <a name="Amplifygen3IntegrationConfigurationEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_integration_configuration.Amplifygen3IntegrationConfigurationEnvironmentVariables;

Amplifygen3IntegrationConfigurationEnvironmentVariables.builder()
//  .key(java.lang.String)
//  .keyOverride(java.lang.String)
//  .type(java.lang.String)
//  .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.key">key</a></code> | <code>java.lang.String</code> | The name of a variable the integration type provides. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.keyOverride">keyOverride</a></code> | <code>java.lang.String</code> | The name that connected apps see the variable as, in place of Key. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.type">type</a></code> | <code>java.lang.String</code> | Whether a custom integration's variable value is plaintext or sensitive. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.value">value</a></code> | <code>java.lang.String</code> | The value of a custom integration's variable. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

The name of a variable the integration type provides.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#key | Amplifygen3IntegrationConfiguration#key}

---

##### `keyOverride`<sup>Optional</sup> <a name="keyOverride" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.keyOverride"></a>

```java
public java.lang.String getKeyOverride();
```

- *Type:* java.lang.String

The name that connected apps see the variable as, in place of Key.

Must differ from Key. Required for integration types other than custom.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#key_override | Amplifygen3IntegrationConfiguration#key_override}

---

##### `type`<sup>Optional</sup> <a name="type" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.type"></a>

```java
public java.lang.String getType();
```

- *Type:* java.lang.String

Whether a custom integration's variable value is plaintext or sensitive.

Required for custom integrations and can't be changed for an existing Key. Not allowed for other integration types.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#type | Amplifygen3IntegrationConfiguration#type}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

The value of a custom integration's variable.

Write-only. CloudFormation can't detect drift on it. Not allowed for other integration types.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#value | Amplifygen3IntegrationConfiguration#value}

---

### Amplifygen3IntegrationConfigurationResourceConfiguration <a name="Amplifygen3IntegrationConfigurationResourceConfiguration" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_integration_configuration.Amplifygen3IntegrationConfigurationResourceConfiguration;

Amplifygen3IntegrationConfigurationResourceConfiguration.builder()
//  .bedrock(Amplifygen3IntegrationConfigurationResourceConfigurationBedrock)
//  .custom(Amplifygen3IntegrationConfigurationResourceConfigurationCustom)
//  .dsql(Amplifygen3IntegrationConfigurationResourceConfigurationDsql)
//  .s3(Amplifygen3IntegrationConfigurationResourceConfigurationS3)
    .build();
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

```java
public Amplifygen3IntegrationConfigurationResourceConfigurationBedrock getBedrock();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock">Amplifygen3IntegrationConfigurationResourceConfigurationBedrock</a>

An Amazon Bedrock model. Use with integration type aws:bedrock:model.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#bedrock | Amplifygen3IntegrationConfiguration#bedrock}

---

##### `custom`<sup>Optional</sup> <a name="custom" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.property.custom"></a>

```java
public Amplifygen3IntegrationConfigurationResourceConfigurationCustom getCustom();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom">Amplifygen3IntegrationConfigurationResourceConfigurationCustom</a>

A custom resource. Use with integration type custom.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#custom | Amplifygen3IntegrationConfiguration#custom}

---

##### `dsql`<sup>Optional</sup> <a name="dsql" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.property.dsql"></a>

```java
public Amplifygen3IntegrationConfigurationResourceConfigurationDsql getDsql();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql">Amplifygen3IntegrationConfigurationResourceConfigurationDsql</a>

An Aurora DSQL cluster. Use with integration type aws:dsql:cluster.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#dsql | Amplifygen3IntegrationConfiguration#dsql}

---

##### `s3`<sup>Optional</sup> <a name="s3" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration.property.s3"></a>

```java
public Amplifygen3IntegrationConfigurationResourceConfigurationS3 getS3();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3">Amplifygen3IntegrationConfigurationResourceConfigurationS3</a>

An Amazon S3 bucket. Use with integration type aws:s3:bucket.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#s3 | Amplifygen3IntegrationConfiguration#s3}

---

### Amplifygen3IntegrationConfigurationResourceConfigurationBedrock <a name="Amplifygen3IntegrationConfigurationResourceConfigurationBedrock" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_integration_configuration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock;

Amplifygen3IntegrationConfigurationResourceConfigurationBedrock.builder()
//  .modelId(java.lang.String)
//  .regionName(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock.property.modelId">modelId</a></code> | <code>java.lang.String</code> | The ID of the foundation model or system-defined inference profile. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock.property.regionName">regionName</a></code> | <code>java.lang.String</code> | The Region that apps invoke Amazon Bedrock in. |

---

##### `modelId`<sup>Optional</sup> <a name="modelId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock.property.modelId"></a>

```java
public java.lang.String getModelId();
```

- *Type:* java.lang.String

The ID of the foundation model or system-defined inference profile.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#model_id | Amplifygen3IntegrationConfiguration#model_id}

---

##### `regionName`<sup>Optional</sup> <a name="regionName" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock.property.regionName"></a>

```java
public java.lang.String getRegionName();
```

- *Type:* java.lang.String

The Region that apps invoke Amazon Bedrock in.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#region_name | Amplifygen3IntegrationConfiguration#region_name}

---

### Amplifygen3IntegrationConfigurationResourceConfigurationCustom <a name="Amplifygen3IntegrationConfigurationResourceConfigurationCustom" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_integration_configuration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom;

Amplifygen3IntegrationConfigurationResourceConfigurationCustom.builder()
//  .resourceArn(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom.property.resourceArn">resourceArn</a></code> | <code>java.lang.String</code> | The ARN of the custom resource, when the target is ARN-addressable. |

---

##### `resourceArn`<sup>Optional</sup> <a name="resourceArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom.property.resourceArn"></a>

```java
public java.lang.String getResourceArn();
```

- *Type:* java.lang.String

The ARN of the custom resource, when the target is ARN-addressable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#resource_arn | Amplifygen3IntegrationConfiguration#resource_arn}

---

### Amplifygen3IntegrationConfigurationResourceConfigurationDsql <a name="Amplifygen3IntegrationConfigurationResourceConfigurationDsql" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_integration_configuration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql;

Amplifygen3IntegrationConfigurationResourceConfigurationDsql.builder()
//  .clusterArn(java.lang.String)
//  .databaseUser(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql.property.clusterArn">clusterArn</a></code> | <code>java.lang.String</code> | The ARN of the Aurora DSQL cluster. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql.property.databaseUser">databaseUser</a></code> | <code>java.lang.String</code> | The database user that apps connect as. |

---

##### `clusterArn`<sup>Optional</sup> <a name="clusterArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql.property.clusterArn"></a>

```java
public java.lang.String getClusterArn();
```

- *Type:* java.lang.String

The ARN of the Aurora DSQL cluster.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#cluster_arn | Amplifygen3IntegrationConfiguration#cluster_arn}

---

##### `databaseUser`<sup>Optional</sup> <a name="databaseUser" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql.property.databaseUser"></a>

```java
public java.lang.String getDatabaseUser();
```

- *Type:* java.lang.String

The database user that apps connect as.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#database_user | Amplifygen3IntegrationConfiguration#database_user}

---

### Amplifygen3IntegrationConfigurationResourceConfigurationS3 <a name="Amplifygen3IntegrationConfigurationResourceConfigurationS3" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_integration_configuration.Amplifygen3IntegrationConfigurationResourceConfigurationS3;

Amplifygen3IntegrationConfigurationResourceConfigurationS3.builder()
//  .bucketArn(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3.property.bucketArn">bucketArn</a></code> | <code>java.lang.String</code> | The ARN of the Amazon S3 bucket. |

---

##### `bucketArn`<sup>Optional</sup> <a name="bucketArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3.property.bucketArn"></a>

```java
public java.lang.String getBucketArn();
```

- *Type:* java.lang.String

The ARN of the Amazon S3 bucket.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#bucket_arn | Amplifygen3IntegrationConfiguration#bucket_arn}

---

### Amplifygen3IntegrationConfigurationTags <a name="Amplifygen3IntegrationConfigurationTags" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_integration_configuration.Amplifygen3IntegrationConfigurationTags;

Amplifygen3IntegrationConfigurationTags.builder()
//  .key(java.lang.String)
//  .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags.property.key">key</a></code> | <code>java.lang.String</code> | The key name of the tag. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags.property.value">value</a></code> | <code>java.lang.String</code> | The value for the tag. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

The key name of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#key | Amplifygen3IntegrationConfiguration#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

The value for the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_integration_configuration#value | Amplifygen3IntegrationConfiguration#value}

---

## Classes <a name="Classes" id="Classes"></a>

### Amplifygen3IntegrationConfigurationEnvironmentVariablesList <a name="Amplifygen3IntegrationConfigurationEnvironmentVariablesList" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_integration_configuration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList;

new Amplifygen3IntegrationConfigurationEnvironmentVariablesList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.get"></a>

```java
public Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesList.property.internalValue"></a>

```java
public IResolvable|java.util.List<Amplifygen3IntegrationConfigurationEnvironmentVariables> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>>

---


### Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference <a name="Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_integration_configuration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference;

new Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetKey">resetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetKeyOverride">resetKeyOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetType">resetType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetValue">resetValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetKey` <a name="resetKey" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetKey"></a>

```java
public void resetKey()
```

##### `resetKeyOverride` <a name="resetKeyOverride" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetKeyOverride"></a>

```java
public void resetKeyOverride()
```

##### `resetType` <a name="resetType" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetType"></a>

```java
public void resetType()
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.resetValue"></a>

```java
public void resetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyInput">keyInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyOverrideInput">keyOverrideInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.typeInput">typeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.valueInput">valueInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.key">key</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyOverride">keyOverride</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.type">type</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.value">value</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyInput"></a>

```java
public java.lang.String getKeyInput();
```

- *Type:* java.lang.String

---

##### `keyOverrideInput`<sup>Optional</sup> <a name="keyOverrideInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyOverrideInput"></a>

```java
public java.lang.String getKeyOverrideInput();
```

- *Type:* java.lang.String

---

##### `typeInput`<sup>Optional</sup> <a name="typeInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.typeInput"></a>

```java
public java.lang.String getTypeInput();
```

- *Type:* java.lang.String

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.valueInput"></a>

```java
public java.lang.String getValueInput();
```

- *Type:* java.lang.String

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

---

##### `keyOverride`<sup>Required</sup> <a name="keyOverride" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.keyOverride"></a>

```java
public java.lang.String getKeyOverride();
```

- *Type:* java.lang.String

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.type"></a>

```java
public java.lang.String getType();
```

- *Type:* java.lang.String

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariablesOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3IntegrationConfigurationEnvironmentVariables getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationEnvironmentVariables">Amplifygen3IntegrationConfigurationEnvironmentVariables</a>

---


### Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference <a name="Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_integration_configuration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference;

new Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resetModelId">resetModelId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resetRegionName">resetRegionName</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetModelId` <a name="resetModelId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resetModelId"></a>

```java
public void resetModelId()
```

##### `resetRegionName` <a name="resetRegionName" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.resetRegionName"></a>

```java
public void resetRegionName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.modelIdInput">modelIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.regionNameInput">regionNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.modelId">modelId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.regionName">regionName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock">Amplifygen3IntegrationConfigurationResourceConfigurationBedrock</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `modelIdInput`<sup>Optional</sup> <a name="modelIdInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.modelIdInput"></a>

```java
public java.lang.String getModelIdInput();
```

- *Type:* java.lang.String

---

##### `regionNameInput`<sup>Optional</sup> <a name="regionNameInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.regionNameInput"></a>

```java
public java.lang.String getRegionNameInput();
```

- *Type:* java.lang.String

---

##### `modelId`<sup>Required</sup> <a name="modelId" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.modelId"></a>

```java
public java.lang.String getModelId();
```

- *Type:* java.lang.String

---

##### `regionName`<sup>Required</sup> <a name="regionName" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.regionName"></a>

```java
public java.lang.String getRegionName();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3IntegrationConfigurationResourceConfigurationBedrock getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock">Amplifygen3IntegrationConfigurationResourceConfigurationBedrock</a>

---


### Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference <a name="Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_integration_configuration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference;

new Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.resetResourceArn">resetResourceArn</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetResourceArn` <a name="resetResourceArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.resetResourceArn"></a>

```java
public void resetResourceArn()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.resourceArnInput">resourceArnInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.resourceArn">resourceArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom">Amplifygen3IntegrationConfigurationResourceConfigurationCustom</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `resourceArnInput`<sup>Optional</sup> <a name="resourceArnInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.resourceArnInput"></a>

```java
public java.lang.String getResourceArnInput();
```

- *Type:* java.lang.String

---

##### `resourceArn`<sup>Required</sup> <a name="resourceArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.resourceArn"></a>

```java
public java.lang.String getResourceArn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3IntegrationConfigurationResourceConfigurationCustom getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom">Amplifygen3IntegrationConfigurationResourceConfigurationCustom</a>

---


### Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference <a name="Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_integration_configuration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference;

new Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resetClusterArn">resetClusterArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resetDatabaseUser">resetDatabaseUser</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetClusterArn` <a name="resetClusterArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resetClusterArn"></a>

```java
public void resetClusterArn()
```

##### `resetDatabaseUser` <a name="resetDatabaseUser" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.resetDatabaseUser"></a>

```java
public void resetDatabaseUser()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.clusterArnInput">clusterArnInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.databaseUserInput">databaseUserInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.clusterArn">clusterArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.databaseUser">databaseUser</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql">Amplifygen3IntegrationConfigurationResourceConfigurationDsql</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `clusterArnInput`<sup>Optional</sup> <a name="clusterArnInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.clusterArnInput"></a>

```java
public java.lang.String getClusterArnInput();
```

- *Type:* java.lang.String

---

##### `databaseUserInput`<sup>Optional</sup> <a name="databaseUserInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.databaseUserInput"></a>

```java
public java.lang.String getDatabaseUserInput();
```

- *Type:* java.lang.String

---

##### `clusterArn`<sup>Required</sup> <a name="clusterArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.clusterArn"></a>

```java
public java.lang.String getClusterArn();
```

- *Type:* java.lang.String

---

##### `databaseUser`<sup>Required</sup> <a name="databaseUser" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.databaseUser"></a>

```java
public java.lang.String getDatabaseUser();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3IntegrationConfigurationResourceConfigurationDsql getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql">Amplifygen3IntegrationConfigurationResourceConfigurationDsql</a>

---


### Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference <a name="Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_integration_configuration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference;

new Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putBedrock">putBedrock</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putCustom">putCustom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putDsql">putDsql</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putS3">putS3</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetBedrock">resetBedrock</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetCustom">resetCustom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetDsql">resetDsql</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetS3">resetS3</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putBedrock` <a name="putBedrock" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putBedrock"></a>

```java
public void putBedrock(Amplifygen3IntegrationConfigurationResourceConfigurationBedrock value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putBedrock.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock">Amplifygen3IntegrationConfigurationResourceConfigurationBedrock</a>

---

##### `putCustom` <a name="putCustom" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putCustom"></a>

```java
public void putCustom(Amplifygen3IntegrationConfigurationResourceConfigurationCustom value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putCustom.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom">Amplifygen3IntegrationConfigurationResourceConfigurationCustom</a>

---

##### `putDsql` <a name="putDsql" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putDsql"></a>

```java
public void putDsql(Amplifygen3IntegrationConfigurationResourceConfigurationDsql value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putDsql.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql">Amplifygen3IntegrationConfigurationResourceConfigurationDsql</a>

---

##### `putS3` <a name="putS3" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putS3"></a>

```java
public void putS3(Amplifygen3IntegrationConfigurationResourceConfigurationS3 value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.putS3.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3">Amplifygen3IntegrationConfigurationResourceConfigurationS3</a>

---

##### `resetBedrock` <a name="resetBedrock" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetBedrock"></a>

```java
public void resetBedrock()
```

##### `resetCustom` <a name="resetCustom" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetCustom"></a>

```java
public void resetCustom()
```

##### `resetDsql` <a name="resetDsql" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetDsql"></a>

```java
public void resetDsql()
```

##### `resetS3` <a name="resetS3" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.resetS3"></a>

```java
public void resetS3()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.bedrock">bedrock</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.custom">custom</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.dsql">dsql</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.s3">s3</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.bedrockInput">bedrockInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock">Amplifygen3IntegrationConfigurationResourceConfigurationBedrock</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.customInput">customInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom">Amplifygen3IntegrationConfigurationResourceConfigurationCustom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.dsqlInput">dsqlInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql">Amplifygen3IntegrationConfigurationResourceConfigurationDsql</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.s3Input">s3Input</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3">Amplifygen3IntegrationConfigurationResourceConfigurationS3</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `bedrock`<sup>Required</sup> <a name="bedrock" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.bedrock"></a>

```java
public Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference getBedrock();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationBedrockOutputReference</a>

---

##### `custom`<sup>Required</sup> <a name="custom" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.custom"></a>

```java
public Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference getCustom();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationCustomOutputReference</a>

---

##### `dsql`<sup>Required</sup> <a name="dsql" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.dsql"></a>

```java
public Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference getDsql();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationDsqlOutputReference</a>

---

##### `s3`<sup>Required</sup> <a name="s3" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.s3"></a>

```java
public Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference getS3();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference">Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference</a>

---

##### `bedrockInput`<sup>Optional</sup> <a name="bedrockInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.bedrockInput"></a>

```java
public IResolvable|Amplifygen3IntegrationConfigurationResourceConfigurationBedrock getBedrockInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationBedrock">Amplifygen3IntegrationConfigurationResourceConfigurationBedrock</a>

---

##### `customInput`<sup>Optional</sup> <a name="customInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.customInput"></a>

```java
public IResolvable|Amplifygen3IntegrationConfigurationResourceConfigurationCustom getCustomInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationCustom">Amplifygen3IntegrationConfigurationResourceConfigurationCustom</a>

---

##### `dsqlInput`<sup>Optional</sup> <a name="dsqlInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.dsqlInput"></a>

```java
public IResolvable|Amplifygen3IntegrationConfigurationResourceConfigurationDsql getDsqlInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationDsql">Amplifygen3IntegrationConfigurationResourceConfigurationDsql</a>

---

##### `s3Input`<sup>Optional</sup> <a name="s3Input" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.s3Input"></a>

```java
public IResolvable|Amplifygen3IntegrationConfigurationResourceConfigurationS3 getS3Input();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3">Amplifygen3IntegrationConfigurationResourceConfigurationS3</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3IntegrationConfigurationResourceConfiguration getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfiguration">Amplifygen3IntegrationConfigurationResourceConfiguration</a>

---


### Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference <a name="Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_integration_configuration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference;

new Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.resetBucketArn">resetBucketArn</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetBucketArn` <a name="resetBucketArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.resetBucketArn"></a>

```java
public void resetBucketArn()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.bucketArnInput">bucketArnInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.bucketArn">bucketArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3">Amplifygen3IntegrationConfigurationResourceConfigurationS3</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `bucketArnInput`<sup>Optional</sup> <a name="bucketArnInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.bucketArnInput"></a>

```java
public java.lang.String getBucketArnInput();
```

- *Type:* java.lang.String

---

##### `bucketArn`<sup>Required</sup> <a name="bucketArn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.bucketArn"></a>

```java
public java.lang.String getBucketArn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3OutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3IntegrationConfigurationResourceConfigurationS3 getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationResourceConfigurationS3">Amplifygen3IntegrationConfigurationResourceConfigurationS3</a>

---


### Amplifygen3IntegrationConfigurationTagsList <a name="Amplifygen3IntegrationConfigurationTagsList" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_integration_configuration.Amplifygen3IntegrationConfigurationTagsList;

new Amplifygen3IntegrationConfigurationTagsList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.get"></a>

```java
public Amplifygen3IntegrationConfigurationTagsOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsList.property.internalValue"></a>

```java
public IResolvable|java.util.List<Amplifygen3IntegrationConfigurationTags> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>>

---


### Amplifygen3IntegrationConfigurationTagsOutputReference <a name="Amplifygen3IntegrationConfigurationTagsOutputReference" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_integration_configuration.Amplifygen3IntegrationConfigurationTagsOutputReference;

new Amplifygen3IntegrationConfigurationTagsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.resetKey">resetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.resetValue">resetValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetKey` <a name="resetKey" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.resetKey"></a>

```java
public void resetKey()
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.resetValue"></a>

```java
public void resetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.keyInput">keyInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.valueInput">valueInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.key">key</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.value">value</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.keyInput"></a>

```java
public java.lang.String getKeyInput();
```

- *Type:* java.lang.String

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.valueInput"></a>

```java
public java.lang.String getValueInput();
```

- *Type:* java.lang.String

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTagsOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3IntegrationConfigurationTags getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3IntegrationConfiguration.Amplifygen3IntegrationConfigurationTags">Amplifygen3IntegrationConfigurationTags</a>

---



