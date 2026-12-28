# `redshiftserverlessExpressConfiguration` Submodule <a name="`redshiftserverlessExpressConfiguration` Submodule" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### RedshiftserverlessExpressConfiguration <a name="RedshiftserverlessExpressConfiguration" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration | awscc_redshiftserverless_express_configuration}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer"></a>

```java
import io.cdktn.providers.awscc.redshiftserverless_express_configuration.RedshiftserverlessExpressConfiguration;

RedshiftserverlessExpressConfiguration.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
//  .configParameters(IResolvable|java.util.List<RedshiftserverlessExpressConfigurationConfigParameters>)
//  .loggingConfiguration(RedshiftserverlessExpressConfigurationLoggingConfiguration)
//  .maxCapacity(java.lang.Number)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.configParameters">configParameters</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters">RedshiftserverlessExpressConfigurationConfigParameters</a>></code> | An array of parameters to set for advanced control over a database. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.loggingConfiguration">loggingConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration">RedshiftserverlessExpressConfigurationLoggingConfiguration</a></code> | The logging configuration for the express configuration, including Amazon S3 Tables system-table log publishing. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.maxCapacity">maxCapacity</a></code> | <code>java.lang.Number</code> | The maximum data-warehouse capacity Amazon Redshift Serverless uses to serve queries, in Redshift Processing Units (RPUs). |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `configParameters`<sup>Optional</sup> <a name="configParameters" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.configParameters"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters">RedshiftserverlessExpressConfigurationConfigParameters</a>>

An array of parameters to set for advanced control over a database.

The options are auto_mv, datestyle, enable_case_sensitive_identifier, enable_large_strings_opt_in, enable_user_activity_logging, query_group, search_path, use_fips_ssl, and the query monitoring metrics max_io_skew, max_join_row_count, max_nested_loop_join_row_count, max_query_blocks_read, max_query_execution_time, max_query_queue_time, max_query_temp_blocks_to_disk, max_return_row_count, and max_scan_row_count. Parameters you haven't set are returned with their default values.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#config_parameters | RedshiftserverlessExpressConfiguration#config_parameters}

---

##### `loggingConfiguration`<sup>Optional</sup> <a name="loggingConfiguration" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.loggingConfiguration"></a>

- *Type:* <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration">RedshiftserverlessExpressConfigurationLoggingConfiguration</a>

The logging configuration for the express configuration, including Amazon S3 Tables system-table log publishing.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#logging_configuration | RedshiftserverlessExpressConfiguration#logging_configuration}

---

##### `maxCapacity`<sup>Optional</sup> <a name="maxCapacity" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.Initializer.parameter.maxCapacity"></a>

- *Type:* java.lang.Number

The maximum data-warehouse capacity Amazon Redshift Serverless uses to serve queries, in Redshift Processing Units (RPUs).

To remove a previously set maximum capacity, specify -1. Not returned when no maximum capacity is set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#max_capacity | RedshiftserverlessExpressConfiguration#max_capacity}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.putConfigParameters">putConfigParameters</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.putLoggingConfiguration">putLoggingConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.resetConfigParameters">resetConfigParameters</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.resetLoggingConfiguration">resetLoggingConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.resetMaxCapacity">resetMaxCapacity</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putConfigParameters` <a name="putConfigParameters" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.putConfigParameters"></a>

```java
public void putConfigParameters(IResolvable|java.util.List<RedshiftserverlessExpressConfigurationConfigParameters> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.putConfigParameters.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters">RedshiftserverlessExpressConfigurationConfigParameters</a>>

---

##### `putLoggingConfiguration` <a name="putLoggingConfiguration" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.putLoggingConfiguration"></a>

```java
public void putLoggingConfiguration(RedshiftserverlessExpressConfigurationLoggingConfiguration value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.putLoggingConfiguration.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration">RedshiftserverlessExpressConfigurationLoggingConfiguration</a>

---

##### `resetConfigParameters` <a name="resetConfigParameters" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.resetConfigParameters"></a>

```java
public void resetConfigParameters()
```

##### `resetLoggingConfiguration` <a name="resetLoggingConfiguration" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.resetLoggingConfiguration"></a>

```java
public void resetLoggingConfiguration()
```

##### `resetMaxCapacity` <a name="resetMaxCapacity" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.resetMaxCapacity"></a>

```java
public void resetMaxCapacity()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a RedshiftserverlessExpressConfiguration resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.isConstruct"></a>

```java
import io.cdktn.providers.awscc.redshiftserverless_express_configuration.RedshiftserverlessExpressConfiguration;

RedshiftserverlessExpressConfiguration.isConstruct(java.lang.Object x)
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

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.isTerraformElement"></a>

```java
import io.cdktn.providers.awscc.redshiftserverless_express_configuration.RedshiftserverlessExpressConfiguration;

RedshiftserverlessExpressConfiguration.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.isTerraformResource"></a>

```java
import io.cdktn.providers.awscc.redshiftserverless_express_configuration.RedshiftserverlessExpressConfiguration;

RedshiftserverlessExpressConfiguration.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.generateConfigForImport"></a>

```java
import io.cdktn.providers.awscc.redshiftserverless_express_configuration.RedshiftserverlessExpressConfiguration;

RedshiftserverlessExpressConfiguration.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),RedshiftserverlessExpressConfiguration.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a RedshiftserverlessExpressConfiguration resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the RedshiftserverlessExpressConfiguration to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing RedshiftserverlessExpressConfiguration that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the RedshiftserverlessExpressConfiguration to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.configParameters">configParameters</a></code> | <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList">RedshiftserverlessExpressConfigurationConfigParametersList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.dbName">dbName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.endpoint">endpoint</a></code> | <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference">RedshiftserverlessExpressConfigurationEndpointOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.loggingConfiguration">loggingConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference">RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.workgroupArn">workgroupArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.workgroupName">workgroupName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.configParametersInput">configParametersInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters">RedshiftserverlessExpressConfigurationConfigParameters</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.loggingConfigurationInput">loggingConfigurationInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration">RedshiftserverlessExpressConfigurationLoggingConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.maxCapacityInput">maxCapacityInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.maxCapacity">maxCapacity</a></code> | <code>java.lang.Number</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `configParameters`<sup>Required</sup> <a name="configParameters" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.configParameters"></a>

```java
public RedshiftserverlessExpressConfigurationConfigParametersList getConfigParameters();
```

- *Type:* <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList">RedshiftserverlessExpressConfigurationConfigParametersList</a>

---

##### `dbName`<sup>Required</sup> <a name="dbName" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.dbName"></a>

```java
public java.lang.String getDbName();
```

- *Type:* java.lang.String

---

##### `endpoint`<sup>Required</sup> <a name="endpoint" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.endpoint"></a>

```java
public RedshiftserverlessExpressConfigurationEndpointOutputReference getEndpoint();
```

- *Type:* <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference">RedshiftserverlessExpressConfigurationEndpointOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `loggingConfiguration`<sup>Required</sup> <a name="loggingConfiguration" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.loggingConfiguration"></a>

```java
public RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference getLoggingConfiguration();
```

- *Type:* <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference">RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference</a>

---

##### `workgroupArn`<sup>Required</sup> <a name="workgroupArn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.workgroupArn"></a>

```java
public java.lang.String getWorkgroupArn();
```

- *Type:* java.lang.String

---

##### `workgroupName`<sup>Required</sup> <a name="workgroupName" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.workgroupName"></a>

```java
public java.lang.String getWorkgroupName();
```

- *Type:* java.lang.String

---

##### `configParametersInput`<sup>Optional</sup> <a name="configParametersInput" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.configParametersInput"></a>

```java
public IResolvable|java.util.List<RedshiftserverlessExpressConfigurationConfigParameters> getConfigParametersInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters">RedshiftserverlessExpressConfigurationConfigParameters</a>>

---

##### `loggingConfigurationInput`<sup>Optional</sup> <a name="loggingConfigurationInput" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.loggingConfigurationInput"></a>

```java
public IResolvable|RedshiftserverlessExpressConfigurationLoggingConfiguration getLoggingConfigurationInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration">RedshiftserverlessExpressConfigurationLoggingConfiguration</a>

---

##### `maxCapacityInput`<sup>Optional</sup> <a name="maxCapacityInput" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.maxCapacityInput"></a>

```java
public java.lang.Number getMaxCapacityInput();
```

- *Type:* java.lang.Number

---

##### `maxCapacity`<sup>Required</sup> <a name="maxCapacity" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.maxCapacity"></a>

```java
public java.lang.Number getMaxCapacity();
```

- *Type:* java.lang.Number

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfiguration.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### RedshiftserverlessExpressConfigurationConfig <a name="RedshiftserverlessExpressConfigurationConfig" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.redshiftserverless_express_configuration.RedshiftserverlessExpressConfigurationConfig;

RedshiftserverlessExpressConfigurationConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
//  .configParameters(IResolvable|java.util.List<RedshiftserverlessExpressConfigurationConfigParameters>)
//  .loggingConfiguration(RedshiftserverlessExpressConfigurationLoggingConfiguration)
//  .maxCapacity(java.lang.Number)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.configParameters">configParameters</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters">RedshiftserverlessExpressConfigurationConfigParameters</a>></code> | An array of parameters to set for advanced control over a database. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.loggingConfiguration">loggingConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration">RedshiftserverlessExpressConfigurationLoggingConfiguration</a></code> | The logging configuration for the express configuration, including Amazon S3 Tables system-table log publishing. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.maxCapacity">maxCapacity</a></code> | <code>java.lang.Number</code> | The maximum data-warehouse capacity Amazon Redshift Serverless uses to serve queries, in Redshift Processing Units (RPUs). |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `configParameters`<sup>Optional</sup> <a name="configParameters" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.configParameters"></a>

```java
public IResolvable|java.util.List<RedshiftserverlessExpressConfigurationConfigParameters> getConfigParameters();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters">RedshiftserverlessExpressConfigurationConfigParameters</a>>

An array of parameters to set for advanced control over a database.

The options are auto_mv, datestyle, enable_case_sensitive_identifier, enable_large_strings_opt_in, enable_user_activity_logging, query_group, search_path, use_fips_ssl, and the query monitoring metrics max_io_skew, max_join_row_count, max_nested_loop_join_row_count, max_query_blocks_read, max_query_execution_time, max_query_queue_time, max_query_temp_blocks_to_disk, max_return_row_count, and max_scan_row_count. Parameters you haven't set are returned with their default values.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#config_parameters | RedshiftserverlessExpressConfiguration#config_parameters}

---

##### `loggingConfiguration`<sup>Optional</sup> <a name="loggingConfiguration" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.loggingConfiguration"></a>

```java
public RedshiftserverlessExpressConfigurationLoggingConfiguration getLoggingConfiguration();
```

- *Type:* <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration">RedshiftserverlessExpressConfigurationLoggingConfiguration</a>

The logging configuration for the express configuration, including Amazon S3 Tables system-table log publishing.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#logging_configuration | RedshiftserverlessExpressConfiguration#logging_configuration}

---

##### `maxCapacity`<sup>Optional</sup> <a name="maxCapacity" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfig.property.maxCapacity"></a>

```java
public java.lang.Number getMaxCapacity();
```

- *Type:* java.lang.Number

The maximum data-warehouse capacity Amazon Redshift Serverless uses to serve queries, in Redshift Processing Units (RPUs).

To remove a previously set maximum capacity, specify -1. Not returned when no maximum capacity is set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#max_capacity | RedshiftserverlessExpressConfiguration#max_capacity}

---

### RedshiftserverlessExpressConfigurationConfigParameters <a name="RedshiftserverlessExpressConfigurationConfigParameters" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters.Initializer"></a>

```java
import io.cdktn.providers.awscc.redshiftserverless_express_configuration.RedshiftserverlessExpressConfigurationConfigParameters;

RedshiftserverlessExpressConfigurationConfigParameters.builder()
//  .parameterKey(java.lang.String)
//  .parameterValue(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters.property.parameterKey">parameterKey</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#parameter_key \| RedshiftserverlessExpressConfiguration#parameter_key}. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters.property.parameterValue">parameterValue</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#parameter_value \| RedshiftserverlessExpressConfiguration#parameter_value}. |

---

##### `parameterKey`<sup>Optional</sup> <a name="parameterKey" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters.property.parameterKey"></a>

```java
public java.lang.String getParameterKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#parameter_key | RedshiftserverlessExpressConfiguration#parameter_key}.

---

##### `parameterValue`<sup>Optional</sup> <a name="parameterValue" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters.property.parameterValue"></a>

```java
public java.lang.String getParameterValue();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#parameter_value | RedshiftserverlessExpressConfiguration#parameter_value}.

---

### RedshiftserverlessExpressConfigurationEndpoint <a name="RedshiftserverlessExpressConfigurationEndpoint" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpoint"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpoint.Initializer"></a>

```java
import io.cdktn.providers.awscc.redshiftserverless_express_configuration.RedshiftserverlessExpressConfigurationEndpoint;

RedshiftserverlessExpressConfigurationEndpoint.builder()
    .build();
```


### RedshiftserverlessExpressConfigurationLoggingConfiguration <a name="RedshiftserverlessExpressConfigurationLoggingConfiguration" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.Initializer"></a>

```java
import io.cdktn.providers.awscc.redshiftserverless_express_configuration.RedshiftserverlessExpressConfigurationLoggingConfiguration;

RedshiftserverlessExpressConfigurationLoggingConfiguration.builder()
//  .logDestinationType(java.lang.String)
//  .logExports(java.util.List<java.lang.String>)
//  .s3TableAction(java.lang.String)
//  .s3TableGranularity(java.lang.String)
//  .s3TableKmsKeyId(java.lang.String)
//  .s3TableNames(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.logDestinationType">logDestinationType</a></code> | <code>java.lang.String</code> | The destination type for log publishing. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.logExports">logExports</a></code> | <code>java.util.List<java.lang.String></code> | The types of logs exported to Amazon CloudWatch for the workgroup. An empty list means no logs are exported. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.s3TableAction">s3TableAction</a></code> | <code>java.lang.String</code> | Whether to enable or disable S3 Tables log publishing. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.s3TableGranularity">s3TableGranularity</a></code> | <code>java.lang.String</code> | The scope for S3 Tables publishing. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.s3TableKmsKeyId">s3TableKmsKeyId</a></code> | <code>java.lang.String</code> | The KMS key used to encrypt the published S3 Tables. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.s3TableNames">s3TableNames</a></code> | <code>java.util.List<java.lang.String></code> | The system tables (or "all") to publish to S3 Tables. |

---

##### `logDestinationType`<sup>Optional</sup> <a name="logDestinationType" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.logDestinationType"></a>

```java
public java.lang.String getLogDestinationType();
```

- *Type:* java.lang.String

The destination type for log publishing.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#log_destination_type | RedshiftserverlessExpressConfiguration#log_destination_type}

---

##### `logExports`<sup>Optional</sup> <a name="logExports" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.logExports"></a>

```java
public java.util.List<java.lang.String> getLogExports();
```

- *Type:* java.util.List<java.lang.String>

The types of logs exported to Amazon CloudWatch for the workgroup. An empty list means no logs are exported.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#log_exports | RedshiftserverlessExpressConfiguration#log_exports}

---

##### `s3TableAction`<sup>Optional</sup> <a name="s3TableAction" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.s3TableAction"></a>

```java
public java.lang.String getS3TableAction();
```

- *Type:* java.lang.String

Whether to enable or disable S3 Tables log publishing.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#s3_table_action | RedshiftserverlessExpressConfiguration#s3_table_action}

---

##### `s3TableGranularity`<sup>Optional</sup> <a name="s3TableGranularity" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.s3TableGranularity"></a>

```java
public java.lang.String getS3TableGranularity();
```

- *Type:* java.lang.String

The scope for S3 Tables publishing.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#s3_table_granularity | RedshiftserverlessExpressConfiguration#s3_table_granularity}

---

##### `s3TableKmsKeyId`<sup>Optional</sup> <a name="s3TableKmsKeyId" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.s3TableKmsKeyId"></a>

```java
public java.lang.String getS3TableKmsKeyId();
```

- *Type:* java.lang.String

The KMS key used to encrypt the published S3 Tables.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#s3_table_kms_key_id | RedshiftserverlessExpressConfiguration#s3_table_kms_key_id}

---

##### `s3TableNames`<sup>Optional</sup> <a name="s3TableNames" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration.property.s3TableNames"></a>

```java
public java.util.List<java.lang.String> getS3TableNames();
```

- *Type:* java.util.List<java.lang.String>

The system tables (or "all") to publish to S3 Tables.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/redshiftserverless_express_configuration#s3_table_names | RedshiftserverlessExpressConfiguration#s3_table_names}

---

### RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus <a name="RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus.Initializer"></a>

```java
import io.cdktn.providers.awscc.redshiftserverless_express_configuration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus;

RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus.builder()
    .build();
```


## Classes <a name="Classes" id="Classes"></a>

### RedshiftserverlessExpressConfigurationConfigParametersList <a name="RedshiftserverlessExpressConfigurationConfigParametersList" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.Initializer"></a>

```java
import io.cdktn.providers.awscc.redshiftserverless_express_configuration.RedshiftserverlessExpressConfigurationConfigParametersList;

new RedshiftserverlessExpressConfigurationConfigParametersList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.get"></a>

```java
public RedshiftserverlessExpressConfigurationConfigParametersOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters">RedshiftserverlessExpressConfigurationConfigParameters</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersList.property.internalValue"></a>

```java
public IResolvable|java.util.List<RedshiftserverlessExpressConfigurationConfigParameters> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters">RedshiftserverlessExpressConfigurationConfigParameters</a>>

---


### RedshiftserverlessExpressConfigurationConfigParametersOutputReference <a name="RedshiftserverlessExpressConfigurationConfigParametersOutputReference" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.redshiftserverless_express_configuration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference;

new RedshiftserverlessExpressConfigurationConfigParametersOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.resetParameterKey">resetParameterKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.resetParameterValue">resetParameterValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetParameterKey` <a name="resetParameterKey" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.resetParameterKey"></a>

```java
public void resetParameterKey()
```

##### `resetParameterValue` <a name="resetParameterValue" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.resetParameterValue"></a>

```java
public void resetParameterValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.parameterKeyInput">parameterKeyInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.parameterValueInput">parameterValueInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.parameterKey">parameterKey</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.parameterValue">parameterValue</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters">RedshiftserverlessExpressConfigurationConfigParameters</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `parameterKeyInput`<sup>Optional</sup> <a name="parameterKeyInput" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.parameterKeyInput"></a>

```java
public java.lang.String getParameterKeyInput();
```

- *Type:* java.lang.String

---

##### `parameterValueInput`<sup>Optional</sup> <a name="parameterValueInput" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.parameterValueInput"></a>

```java
public java.lang.String getParameterValueInput();
```

- *Type:* java.lang.String

---

##### `parameterKey`<sup>Required</sup> <a name="parameterKey" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.parameterKey"></a>

```java
public java.lang.String getParameterKey();
```

- *Type:* java.lang.String

---

##### `parameterValue`<sup>Required</sup> <a name="parameterValue" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.parameterValue"></a>

```java
public java.lang.String getParameterValue();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParametersOutputReference.property.internalValue"></a>

```java
public IResolvable|RedshiftserverlessExpressConfigurationConfigParameters getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationConfigParameters">RedshiftserverlessExpressConfigurationConfigParameters</a>

---


### RedshiftserverlessExpressConfigurationEndpointOutputReference <a name="RedshiftserverlessExpressConfigurationEndpointOutputReference" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.redshiftserverless_express_configuration.RedshiftserverlessExpressConfigurationEndpointOutputReference;

new RedshiftserverlessExpressConfigurationEndpointOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.property.address">address</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.property.port">port</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpoint">RedshiftserverlessExpressConfigurationEndpoint</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `address`<sup>Required</sup> <a name="address" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.property.address"></a>

```java
public java.lang.String getAddress();
```

- *Type:* java.lang.String

---

##### `port`<sup>Required</sup> <a name="port" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.property.port"></a>

```java
public java.lang.Number getPort();
```

- *Type:* java.lang.Number

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpointOutputReference.property.internalValue"></a>

```java
public RedshiftserverlessExpressConfigurationEndpoint getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationEndpoint">RedshiftserverlessExpressConfigurationEndpoint</a>

---


### RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference <a name="RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.redshiftserverless_express_configuration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference;

new RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetLogDestinationType">resetLogDestinationType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetLogExports">resetLogExports</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetS3TableAction">resetS3TableAction</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetS3TableGranularity">resetS3TableGranularity</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetS3TableKmsKeyId">resetS3TableKmsKeyId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetS3TableNames">resetS3TableNames</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetLogDestinationType` <a name="resetLogDestinationType" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetLogDestinationType"></a>

```java
public void resetLogDestinationType()
```

##### `resetLogExports` <a name="resetLogExports" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetLogExports"></a>

```java
public void resetLogExports()
```

##### `resetS3TableAction` <a name="resetS3TableAction" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetS3TableAction"></a>

```java
public void resetS3TableAction()
```

##### `resetS3TableGranularity` <a name="resetS3TableGranularity" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetS3TableGranularity"></a>

```java
public void resetS3TableGranularity()
```

##### `resetS3TableKmsKeyId` <a name="resetS3TableKmsKeyId" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetS3TableKmsKeyId"></a>

```java
public void resetS3TableKmsKeyId()
```

##### `resetS3TableNames` <a name="resetS3TableNames" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.resetS3TableNames"></a>

```java
public void resetS3TableNames()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TablePublishStatus">s3TablePublishStatus</a></code> | <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference">RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.logDestinationTypeInput">logDestinationTypeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.logExportsInput">logExportsInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableActionInput">s3TableActionInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableGranularityInput">s3TableGranularityInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableKmsKeyIdInput">s3TableKmsKeyIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableNamesInput">s3TableNamesInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.logDestinationType">logDestinationType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.logExports">logExports</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableAction">s3TableAction</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableGranularity">s3TableGranularity</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableKmsKeyId">s3TableKmsKeyId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableNames">s3TableNames</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration">RedshiftserverlessExpressConfigurationLoggingConfiguration</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `s3TablePublishStatus`<sup>Required</sup> <a name="s3TablePublishStatus" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TablePublishStatus"></a>

```java
public RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference getS3TablePublishStatus();
```

- *Type:* <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference">RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference</a>

---

##### `logDestinationTypeInput`<sup>Optional</sup> <a name="logDestinationTypeInput" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.logDestinationTypeInput"></a>

```java
public java.lang.String getLogDestinationTypeInput();
```

- *Type:* java.lang.String

---

##### `logExportsInput`<sup>Optional</sup> <a name="logExportsInput" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.logExportsInput"></a>

```java
public java.util.List<java.lang.String> getLogExportsInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `s3TableActionInput`<sup>Optional</sup> <a name="s3TableActionInput" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableActionInput"></a>

```java
public java.lang.String getS3TableActionInput();
```

- *Type:* java.lang.String

---

##### `s3TableGranularityInput`<sup>Optional</sup> <a name="s3TableGranularityInput" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableGranularityInput"></a>

```java
public java.lang.String getS3TableGranularityInput();
```

- *Type:* java.lang.String

---

##### `s3TableKmsKeyIdInput`<sup>Optional</sup> <a name="s3TableKmsKeyIdInput" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableKmsKeyIdInput"></a>

```java
public java.lang.String getS3TableKmsKeyIdInput();
```

- *Type:* java.lang.String

---

##### `s3TableNamesInput`<sup>Optional</sup> <a name="s3TableNamesInput" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableNamesInput"></a>

```java
public java.util.List<java.lang.String> getS3TableNamesInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `logDestinationType`<sup>Required</sup> <a name="logDestinationType" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.logDestinationType"></a>

```java
public java.lang.String getLogDestinationType();
```

- *Type:* java.lang.String

---

##### `logExports`<sup>Required</sup> <a name="logExports" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.logExports"></a>

```java
public java.util.List<java.lang.String> getLogExports();
```

- *Type:* java.util.List<java.lang.String>

---

##### `s3TableAction`<sup>Required</sup> <a name="s3TableAction" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableAction"></a>

```java
public java.lang.String getS3TableAction();
```

- *Type:* java.lang.String

---

##### `s3TableGranularity`<sup>Required</sup> <a name="s3TableGranularity" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableGranularity"></a>

```java
public java.lang.String getS3TableGranularity();
```

- *Type:* java.lang.String

---

##### `s3TableKmsKeyId`<sup>Required</sup> <a name="s3TableKmsKeyId" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableKmsKeyId"></a>

```java
public java.lang.String getS3TableKmsKeyId();
```

- *Type:* java.lang.String

---

##### `s3TableNames`<sup>Required</sup> <a name="s3TableNames" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.s3TableNames"></a>

```java
public java.util.List<java.lang.String> getS3TableNames();
```

- *Type:* java.util.List<java.lang.String>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationOutputReference.property.internalValue"></a>

```java
public IResolvable|RedshiftserverlessExpressConfigurationLoggingConfiguration getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfiguration">RedshiftserverlessExpressConfigurationLoggingConfiguration</a>

---


### RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference <a name="RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.redshiftserverless_express_configuration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference;

new RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.enabledAll">enabledAll</a></code> | <code>io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.lastIngestionTimes">lastIngestionTimes</a></code> | <code>io.cdktn.cdktn.StringMap</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.s3TableNamespace">s3TableNamespace</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.s3Tables">s3Tables</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus">RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `enabledAll`<sup>Required</sup> <a name="enabledAll" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.enabledAll"></a>

```java
public IResolvable getEnabledAll();
```

- *Type:* io.cdktn.cdktn.IResolvable

---

##### `lastIngestionTimes`<sup>Required</sup> <a name="lastIngestionTimes" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.lastIngestionTimes"></a>

```java
public StringMap getLastIngestionTimes();
```

- *Type:* io.cdktn.cdktn.StringMap

---

##### `s3TableNamespace`<sup>Required</sup> <a name="s3TableNamespace" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.s3TableNamespace"></a>

```java
public java.lang.String getS3TableNamespace();
```

- *Type:* java.lang.String

---

##### `s3Tables`<sup>Required</sup> <a name="s3Tables" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.s3Tables"></a>

```java
public java.util.List<java.lang.String> getS3Tables();
```

- *Type:* java.util.List<java.lang.String>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatusOutputReference.property.internalValue"></a>

```java
public RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.redshiftserverlessExpressConfiguration.RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus">RedshiftserverlessExpressConfigurationLoggingConfigurationS3TablePublishStatus</a>

---



