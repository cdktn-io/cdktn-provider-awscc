# `cloudwatchExperiment` Submodule <a name="`cloudwatchExperiment` Submodule" id="@cdktn/provider-awscc.cloudwatchExperiment"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### CloudwatchExperiment <a name="CloudwatchExperiment" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment | awscc_cloudwatch_experiment}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudwatch_experiment.CloudwatchExperiment;

CloudwatchExperiment.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .experimentConfig(CloudwatchExperimentExperimentConfig)
    .experimentType(java.lang.String)
    .target(CloudwatchExperimentTarget)
//  .description(java.lang.String)
//  .name(java.lang.String)
//  .tags(IResolvable|java.util.List<CloudwatchExperimentTags>)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.experimentConfig">experimentConfig</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfig">CloudwatchExperimentExperimentConfig</a></code> | The configuration for the experiment's type. Its member must match ExperimentType: a DATASET experiment takes ExperimentConfig.Dataset. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.experimentType">experimentType</a></code> | <code>java.lang.String</code> | The type of the experiment, which determines what its runs test the target against. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.target">target</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget">CloudwatchExperimentTarget</a></code> | The target that the experiment tests, including its service name, environment, and definition. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.description">description</a></code> | <code>java.lang.String</code> | A description of the experiment. Up to 1,024 characters, with no control characters. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.name">name</a></code> | <code>java.lang.String</code> | The name of the experiment, 1 to 256 characters with no control characters. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.tags">tags</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags">CloudwatchExperimentTags</a>></code> | An array of key-value pairs to apply to this resource. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `experimentConfig`<sup>Required</sup> <a name="experimentConfig" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.experimentConfig"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfig">CloudwatchExperimentExperimentConfig</a>

The configuration for the experiment's type. Its member must match ExperimentType: a DATASET experiment takes ExperimentConfig.Dataset.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#experiment_config | CloudwatchExperiment#experiment_config}

---

##### `experimentType`<sup>Required</sup> <a name="experimentType" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.experimentType"></a>

- *Type:* java.lang.String

The type of the experiment, which determines what its runs test the target against.

Cannot be changed after the experiment is created.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#experiment_type | CloudwatchExperiment#experiment_type}

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.target"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget">CloudwatchExperimentTarget</a>

The target that the experiment tests, including its service name, environment, and definition.

Cannot be changed after the experiment is created.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#target | CloudwatchExperiment#target}

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.description"></a>

- *Type:* java.lang.String

A description of the experiment. Up to 1,024 characters, with no control characters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#description | CloudwatchExperiment#description}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.name"></a>

- *Type:* java.lang.String

The name of the experiment, 1 to 256 characters with no control characters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#name | CloudwatchExperiment#name}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.Initializer.parameter.tags"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags">CloudwatchExperimentTags</a>>

An array of key-value pairs to apply to this resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#tags | CloudwatchExperiment#tags}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.putExperimentConfig">putExperimentConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.putTags">putTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.putTarget">putTarget</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.resetDescription">resetDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.resetName">resetName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.resetTags">resetTags</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putExperimentConfig` <a name="putExperimentConfig" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.putExperimentConfig"></a>

```java
public void putExperimentConfig(CloudwatchExperimentExperimentConfig value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.putExperimentConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfig">CloudwatchExperimentExperimentConfig</a>

---

##### `putTags` <a name="putTags" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.putTags"></a>

```java
public void putTags(IResolvable|java.util.List<CloudwatchExperimentTags> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.putTags.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags">CloudwatchExperimentTags</a>>

---

##### `putTarget` <a name="putTarget" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.putTarget"></a>

```java
public void putTarget(CloudwatchExperimentTarget value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.putTarget.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget">CloudwatchExperimentTarget</a>

---

##### `resetDescription` <a name="resetDescription" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.resetDescription"></a>

```java
public void resetDescription()
```

##### `resetName` <a name="resetName" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.resetName"></a>

```java
public void resetName()
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.resetTags"></a>

```java
public void resetTags()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a CloudwatchExperiment resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.isConstruct"></a>

```java
import io.cdktn.providers.awscc.cloudwatch_experiment.CloudwatchExperiment;

CloudwatchExperiment.isConstruct(java.lang.Object x)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.isTerraformElement"></a>

```java
import io.cdktn.providers.awscc.cloudwatch_experiment.CloudwatchExperiment;

CloudwatchExperiment.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.isTerraformResource"></a>

```java
import io.cdktn.providers.awscc.cloudwatch_experiment.CloudwatchExperiment;

CloudwatchExperiment.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.generateConfigForImport"></a>

```java
import io.cdktn.providers.awscc.cloudwatch_experiment.CloudwatchExperiment;

CloudwatchExperiment.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),CloudwatchExperiment.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a CloudwatchExperiment resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the CloudwatchExperiment to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing CloudwatchExperiment that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the CloudwatchExperiment to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.arn">arn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.createdAt">createdAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.experimentConfig">experimentConfig</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference">CloudwatchExperimentExperimentConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.experimentId">experimentId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList">CloudwatchExperimentTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.target">target</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference">CloudwatchExperimentTargetOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.updatedAt">updatedAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.descriptionInput">descriptionInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.experimentConfigInput">experimentConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfig">CloudwatchExperimentExperimentConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.experimentTypeInput">experimentTypeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.tagsInput">tagsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags">CloudwatchExperimentTags</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.targetInput">targetInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget">CloudwatchExperimentTarget</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.description">description</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.experimentType">experimentType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.arn"></a>

```java
public java.lang.String getArn();
```

- *Type:* java.lang.String

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.createdAt"></a>

```java
public java.lang.String getCreatedAt();
```

- *Type:* java.lang.String

---

##### `experimentConfig`<sup>Required</sup> <a name="experimentConfig" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.experimentConfig"></a>

```java
public CloudwatchExperimentExperimentConfigOutputReference getExperimentConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference">CloudwatchExperimentExperimentConfigOutputReference</a>

---

##### `experimentId`<sup>Required</sup> <a name="experimentId" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.experimentId"></a>

```java
public java.lang.String getExperimentId();
```

- *Type:* java.lang.String

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.tags"></a>

```java
public CloudwatchExperimentTagsList getTags();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList">CloudwatchExperimentTagsList</a>

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.target"></a>

```java
public CloudwatchExperimentTargetOutputReference getTarget();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference">CloudwatchExperimentTargetOutputReference</a>

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.updatedAt"></a>

```java
public java.lang.String getUpdatedAt();
```

- *Type:* java.lang.String

---

##### `descriptionInput`<sup>Optional</sup> <a name="descriptionInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.descriptionInput"></a>

```java
public java.lang.String getDescriptionInput();
```

- *Type:* java.lang.String

---

##### `experimentConfigInput`<sup>Optional</sup> <a name="experimentConfigInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.experimentConfigInput"></a>

```java
public IResolvable|CloudwatchExperimentExperimentConfig getExperimentConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfig">CloudwatchExperimentExperimentConfig</a>

---

##### `experimentTypeInput`<sup>Optional</sup> <a name="experimentTypeInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.experimentTypeInput"></a>

```java
public java.lang.String getExperimentTypeInput();
```

- *Type:* java.lang.String

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.tagsInput"></a>

```java
public IResolvable|java.util.List<CloudwatchExperimentTags> getTagsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags">CloudwatchExperimentTags</a>>

---

##### `targetInput`<sup>Optional</sup> <a name="targetInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.targetInput"></a>

```java
public IResolvable|CloudwatchExperimentTarget getTargetInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget">CloudwatchExperimentTarget</a>

---

##### `description`<sup>Required</sup> <a name="description" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.description"></a>

```java
public java.lang.String getDescription();
```

- *Type:* java.lang.String

---

##### `experimentType`<sup>Required</sup> <a name="experimentType" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.experimentType"></a>

```java
public java.lang.String getExperimentType();
```

- *Type:* java.lang.String

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperiment.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### CloudwatchExperimentConfig <a name="CloudwatchExperimentConfig" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudwatch_experiment.CloudwatchExperimentConfig;

CloudwatchExperimentConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .experimentConfig(CloudwatchExperimentExperimentConfig)
    .experimentType(java.lang.String)
    .target(CloudwatchExperimentTarget)
//  .description(java.lang.String)
//  .name(java.lang.String)
//  .tags(IResolvable|java.util.List<CloudwatchExperimentTags>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.experimentConfig">experimentConfig</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfig">CloudwatchExperimentExperimentConfig</a></code> | The configuration for the experiment's type. Its member must match ExperimentType: a DATASET experiment takes ExperimentConfig.Dataset. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.experimentType">experimentType</a></code> | <code>java.lang.String</code> | The type of the experiment, which determines what its runs test the target against. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.target">target</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget">CloudwatchExperimentTarget</a></code> | The target that the experiment tests, including its service name, environment, and definition. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.description">description</a></code> | <code>java.lang.String</code> | A description of the experiment. Up to 1,024 characters, with no control characters. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.name">name</a></code> | <code>java.lang.String</code> | The name of the experiment, 1 to 256 characters with no control characters. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.tags">tags</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags">CloudwatchExperimentTags</a>></code> | An array of key-value pairs to apply to this resource. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `experimentConfig`<sup>Required</sup> <a name="experimentConfig" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.experimentConfig"></a>

```java
public CloudwatchExperimentExperimentConfig getExperimentConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfig">CloudwatchExperimentExperimentConfig</a>

The configuration for the experiment's type. Its member must match ExperimentType: a DATASET experiment takes ExperimentConfig.Dataset.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#experiment_config | CloudwatchExperiment#experiment_config}

---

##### `experimentType`<sup>Required</sup> <a name="experimentType" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.experimentType"></a>

```java
public java.lang.String getExperimentType();
```

- *Type:* java.lang.String

The type of the experiment, which determines what its runs test the target against.

Cannot be changed after the experiment is created.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#experiment_type | CloudwatchExperiment#experiment_type}

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.target"></a>

```java
public CloudwatchExperimentTarget getTarget();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget">CloudwatchExperimentTarget</a>

The target that the experiment tests, including its service name, environment, and definition.

Cannot be changed after the experiment is created.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#target | CloudwatchExperiment#target}

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.description"></a>

```java
public java.lang.String getDescription();
```

- *Type:* java.lang.String

A description of the experiment. Up to 1,024 characters, with no control characters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#description | CloudwatchExperiment#description}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

The name of the experiment, 1 to 256 characters with no control characters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#name | CloudwatchExperiment#name}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentConfig.property.tags"></a>

```java
public IResolvable|java.util.List<CloudwatchExperimentTags> getTags();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags">CloudwatchExperimentTags</a>>

An array of key-value pairs to apply to this resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#tags | CloudwatchExperiment#tags}

---

### CloudwatchExperimentExperimentConfig <a name="CloudwatchExperimentExperimentConfig" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudwatch_experiment.CloudwatchExperimentExperimentConfig;

CloudwatchExperimentExperimentConfig.builder()
    .dataset(CloudwatchExperimentExperimentConfigDataset)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfig.property.dataset">dataset</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset">CloudwatchExperimentExperimentConfigDataset</a></code> | Configuration for a DATASET experiment, whose runs test the target against a dataset's cases. |

---

##### `dataset`<sup>Required</sup> <a name="dataset" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfig.property.dataset"></a>

```java
public CloudwatchExperimentExperimentConfigDataset getDataset();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset">CloudwatchExperimentExperimentConfigDataset</a>

Configuration for a DATASET experiment, whose runs test the target against a dataset's cases.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#dataset | CloudwatchExperiment#dataset}

---

### CloudwatchExperimentExperimentConfigDataset <a name="CloudwatchExperimentExperimentConfigDataset" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudwatch_experiment.CloudwatchExperimentExperimentConfigDataset;

CloudwatchExperimentExperimentConfigDataset.builder()
    .executionRoleArn(java.lang.String)
    .resultsLogGroup(java.lang.String)
//  .collectTraceStats(java.lang.Boolean|IResolvable)
//  .traceLogGroups(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset.property.executionRoleArn">executionRoleArn</a></code> | <code>java.lang.String</code> | The ARN of the IAM role that the service assumes to perform hosted runs and write run records. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset.property.resultsLogGroup">resultsLogGroup</a></code> | <code>java.lang.String</code> | The name of a Standard-class log group in the account for run results, starting with /aws/cloudwatch/experiments/. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset.property.collectTraceStats">collectTraceStats</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether to collect statistics from the target's spans after each run ends. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset.property.traceLogGroups">traceLogGroups</a></code> | <code>java.util.List<java.lang.String></code> | The log groups that contain the target's spans, if they are not in aws/spans. |

---

##### `executionRoleArn`<sup>Required</sup> <a name="executionRoleArn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset.property.executionRoleArn"></a>

```java
public java.lang.String getExecutionRoleArn();
```

- *Type:* java.lang.String

The ARN of the IAM role that the service assumes to perform hosted runs and write run records.

The role's trust policy must allow the CloudWatch service principal to assume it, with conditions on the experiment's account (aws:SourceAccount) and ARN (aws:SourceArn).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#execution_role_arn | CloudwatchExperiment#execution_role_arn}

---

##### `resultsLogGroup`<sup>Required</sup> <a name="resultsLogGroup" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset.property.resultsLogGroup"></a>

```java
public java.lang.String getResultsLogGroup();
```

- *Type:* java.lang.String

The name of a Standard-class log group in the account for run results, starting with /aws/cloudwatch/experiments/.

Each run writes to its own log stream in it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#results_log_group | CloudwatchExperiment#results_log_group}

---

##### `collectTraceStats`<sup>Optional</sup> <a name="collectTraceStats" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset.property.collectTraceStats"></a>

```java
public java.lang.Boolean|IResolvable getCollectTraceStats();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether to collect statistics from the target's spans after each run ends.

When true, the execution role needs telemetry query permissions, and the queries are billed to the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#collect_trace_stats | CloudwatchExperiment#collect_trace_stats}

---

##### `traceLogGroups`<sup>Optional</sup> <a name="traceLogGroups" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset.property.traceLogGroups"></a>

```java
public java.util.List<java.lang.String> getTraceLogGroups();
```

- *Type:* java.util.List<java.lang.String>

The log groups that contain the target's spans, if they are not in aws/spans.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#trace_log_groups | CloudwatchExperiment#trace_log_groups}

---

### CloudwatchExperimentTags <a name="CloudwatchExperimentTags" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudwatch_experiment.CloudwatchExperimentTags;

CloudwatchExperimentTags.builder()
//  .key(java.lang.String)
//  .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags.property.key">key</a></code> | <code>java.lang.String</code> | The key name of the tag. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags.property.value">value</a></code> | <code>java.lang.String</code> | The value for the tag. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

The key name of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#key | CloudwatchExperiment#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

The value for the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#value | CloudwatchExperiment#value}

---

### CloudwatchExperimentTarget <a name="CloudwatchExperimentTarget" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudwatch_experiment.CloudwatchExperimentTarget;

CloudwatchExperimentTarget.builder()
    .definition(CloudwatchExperimentTargetDefinition)
    .environment(java.lang.String)
    .serviceName(java.lang.String)
//  .name(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget.property.definition">definition</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition">CloudwatchExperimentTargetDefinition</a></code> | The kind of target and its identity. Cannot be changed after the experiment is created. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget.property.environment">environment</a></code> | <code>java.lang.String</code> | The environment the target runs in, for example beta or prod. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget.property.serviceName">serviceName</a></code> | <code>java.lang.String</code> | The service.name of the target's spans. Copied, with Environment, into every case and run record. Control characters, apostrophes and backslashes are not allowed. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget.property.name">name</a></code> | <code>java.lang.String</code> | A display name for the target. |

---

##### `definition`<sup>Required</sup> <a name="definition" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget.property.definition"></a>

```java
public CloudwatchExperimentTargetDefinition getDefinition();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition">CloudwatchExperimentTargetDefinition</a>

The kind of target and its identity. Cannot be changed after the experiment is created.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#definition | CloudwatchExperiment#definition}

---

##### `environment`<sup>Required</sup> <a name="environment" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget.property.environment"></a>

```java
public java.lang.String getEnvironment();
```

- *Type:* java.lang.String

The environment the target runs in, for example beta or prod.

Copied, with ServiceName, into every case and run record.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#environment | CloudwatchExperiment#environment}

---

##### `serviceName`<sup>Required</sup> <a name="serviceName" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget.property.serviceName"></a>

```java
public java.lang.String getServiceName();
```

- *Type:* java.lang.String

The service.name of the target's spans. Copied, with Environment, into every case and run record. Control characters, apostrophes and backslashes are not allowed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#service_name | CloudwatchExperiment#service_name}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

A display name for the target.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#name | CloudwatchExperiment#name}

---

### CloudwatchExperimentTargetDefinition <a name="CloudwatchExperimentTargetDefinition" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudwatch_experiment.CloudwatchExperimentTargetDefinition;

CloudwatchExperimentTargetDefinition.builder()
//  .agentCoreRuntime(CloudwatchExperimentTargetDefinitionAgentCoreRuntime)
//  .custom(java.lang.String)
//  .httpsEndpoint(CloudwatchExperimentTargetDefinitionHttpsEndpoint)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition.property.agentCoreRuntime">agentCoreRuntime</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntime">CloudwatchExperimentTargetDefinitionAgentCoreRuntime</a></code> | An AgentCore Runtime target. Each run specifies one of its endpoints. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition.property.custom">custom</a></code> | <code>java.lang.String</code> | Any other target, such as a prompt, a model, or a script. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition.property.httpsEndpoint">httpsEndpoint</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpoint">CloudwatchExperimentTargetDefinitionHttpsEndpoint</a></code> | A service target reached over HTTPS. |

---

##### `agentCoreRuntime`<sup>Optional</sup> <a name="agentCoreRuntime" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition.property.agentCoreRuntime"></a>

```java
public CloudwatchExperimentTargetDefinitionAgentCoreRuntime getAgentCoreRuntime();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntime">CloudwatchExperimentTargetDefinitionAgentCoreRuntime</a>

An AgentCore Runtime target. Each run specifies one of its endpoints.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#agent_core_runtime | CloudwatchExperiment#agent_core_runtime}

---

##### `custom`<sup>Optional</sup> <a name="custom" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition.property.custom"></a>

```java
public java.lang.String getCustom();
```

- *Type:* java.lang.String

Any other target, such as a prompt, a model, or a script.

Used by runs reported from your own code.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#custom | CloudwatchExperiment#custom}

---

##### `httpsEndpoint`<sup>Optional</sup> <a name="httpsEndpoint" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition.property.httpsEndpoint"></a>

```java
public CloudwatchExperimentTargetDefinitionHttpsEndpoint getHttpsEndpoint();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpoint">CloudwatchExperimentTargetDefinitionHttpsEndpoint</a>

A service target reached over HTTPS.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#https_endpoint | CloudwatchExperiment#https_endpoint}

---

### CloudwatchExperimentTargetDefinitionAgentCoreRuntime <a name="CloudwatchExperimentTargetDefinitionAgentCoreRuntime" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntime"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntime.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudwatch_experiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntime;

CloudwatchExperimentTargetDefinitionAgentCoreRuntime.builder()
//  .runtimeArn(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntime.property.runtimeArn">runtimeArn</a></code> | <code>java.lang.String</code> | The ARN of the AgentCore Runtime. |

---

##### `runtimeArn`<sup>Optional</sup> <a name="runtimeArn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntime.property.runtimeArn"></a>

```java
public java.lang.String getRuntimeArn();
```

- *Type:* java.lang.String

The ARN of the AgentCore Runtime.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#runtime_arn | CloudwatchExperiment#runtime_arn}

---

### CloudwatchExperimentTargetDefinitionHttpsEndpoint <a name="CloudwatchExperimentTargetDefinitionHttpsEndpoint" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpoint"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpoint.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudwatch_experiment.CloudwatchExperimentTargetDefinitionHttpsEndpoint;

CloudwatchExperimentTargetDefinitionHttpsEndpoint.builder()
//  .baseUrl(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpoint.property.baseUrl">baseUrl</a></code> | <code>java.lang.String</code> | The base URL of the service. Must use https:// and cannot include userinfo, a query, or a fragment. |

---

##### `baseUrl`<sup>Optional</sup> <a name="baseUrl" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpoint.property.baseUrl"></a>

```java
public java.lang.String getBaseUrl();
```

- *Type:* java.lang.String

The base URL of the service. Must use https:// and cannot include userinfo, a query, or a fragment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudwatch_experiment#base_url | CloudwatchExperiment#base_url}

---

## Classes <a name="Classes" id="Classes"></a>

### CloudwatchExperimentExperimentConfigDatasetOutputReference <a name="CloudwatchExperimentExperimentConfigDatasetOutputReference" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudwatch_experiment.CloudwatchExperimentExperimentConfigDatasetOutputReference;

new CloudwatchExperimentExperimentConfigDatasetOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.resetCollectTraceStats">resetCollectTraceStats</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.resetTraceLogGroups">resetTraceLogGroups</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetCollectTraceStats` <a name="resetCollectTraceStats" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.resetCollectTraceStats"></a>

```java
public void resetCollectTraceStats()
```

##### `resetTraceLogGroups` <a name="resetTraceLogGroups" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.resetTraceLogGroups"></a>

```java
public void resetTraceLogGroups()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.collectTraceStatsInput">collectTraceStatsInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.executionRoleArnInput">executionRoleArnInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.resultsLogGroupInput">resultsLogGroupInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.traceLogGroupsInput">traceLogGroupsInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.collectTraceStats">collectTraceStats</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.executionRoleArn">executionRoleArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.resultsLogGroup">resultsLogGroup</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.traceLogGroups">traceLogGroups</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset">CloudwatchExperimentExperimentConfigDataset</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `collectTraceStatsInput`<sup>Optional</sup> <a name="collectTraceStatsInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.collectTraceStatsInput"></a>

```java
public java.lang.Boolean|IResolvable getCollectTraceStatsInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `executionRoleArnInput`<sup>Optional</sup> <a name="executionRoleArnInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.executionRoleArnInput"></a>

```java
public java.lang.String getExecutionRoleArnInput();
```

- *Type:* java.lang.String

---

##### `resultsLogGroupInput`<sup>Optional</sup> <a name="resultsLogGroupInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.resultsLogGroupInput"></a>

```java
public java.lang.String getResultsLogGroupInput();
```

- *Type:* java.lang.String

---

##### `traceLogGroupsInput`<sup>Optional</sup> <a name="traceLogGroupsInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.traceLogGroupsInput"></a>

```java
public java.util.List<java.lang.String> getTraceLogGroupsInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `collectTraceStats`<sup>Required</sup> <a name="collectTraceStats" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.collectTraceStats"></a>

```java
public java.lang.Boolean|IResolvable getCollectTraceStats();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `executionRoleArn`<sup>Required</sup> <a name="executionRoleArn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.executionRoleArn"></a>

```java
public java.lang.String getExecutionRoleArn();
```

- *Type:* java.lang.String

---

##### `resultsLogGroup`<sup>Required</sup> <a name="resultsLogGroup" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.resultsLogGroup"></a>

```java
public java.lang.String getResultsLogGroup();
```

- *Type:* java.lang.String

---

##### `traceLogGroups`<sup>Required</sup> <a name="traceLogGroups" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.traceLogGroups"></a>

```java
public java.util.List<java.lang.String> getTraceLogGroups();
```

- *Type:* java.util.List<java.lang.String>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference.property.internalValue"></a>

```java
public IResolvable|CloudwatchExperimentExperimentConfigDataset getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset">CloudwatchExperimentExperimentConfigDataset</a>

---


### CloudwatchExperimentExperimentConfigOutputReference <a name="CloudwatchExperimentExperimentConfigOutputReference" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudwatch_experiment.CloudwatchExperimentExperimentConfigOutputReference;

new CloudwatchExperimentExperimentConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.putDataset">putDataset</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putDataset` <a name="putDataset" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.putDataset"></a>

```java
public void putDataset(CloudwatchExperimentExperimentConfigDataset value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.putDataset.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset">CloudwatchExperimentExperimentConfigDataset</a>

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.property.dataset">dataset</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference">CloudwatchExperimentExperimentConfigDatasetOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.property.datasetInput">datasetInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset">CloudwatchExperimentExperimentConfigDataset</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfig">CloudwatchExperimentExperimentConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `dataset`<sup>Required</sup> <a name="dataset" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.property.dataset"></a>

```java
public CloudwatchExperimentExperimentConfigDatasetOutputReference getDataset();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDatasetOutputReference">CloudwatchExperimentExperimentConfigDatasetOutputReference</a>

---

##### `datasetInput`<sup>Optional</sup> <a name="datasetInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.property.datasetInput"></a>

```java
public IResolvable|CloudwatchExperimentExperimentConfigDataset getDatasetInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigDataset">CloudwatchExperimentExperimentConfigDataset</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|CloudwatchExperimentExperimentConfig getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentExperimentConfig">CloudwatchExperimentExperimentConfig</a>

---


### CloudwatchExperimentTagsList <a name="CloudwatchExperimentTagsList" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudwatch_experiment.CloudwatchExperimentTagsList;

new CloudwatchExperimentTagsList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.get"></a>

```java
public CloudwatchExperimentTagsOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags">CloudwatchExperimentTags</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsList.property.internalValue"></a>

```java
public IResolvable|java.util.List<CloudwatchExperimentTags> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags">CloudwatchExperimentTags</a>>

---


### CloudwatchExperimentTagsOutputReference <a name="CloudwatchExperimentTagsOutputReference" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudwatch_experiment.CloudwatchExperimentTagsOutputReference;

new CloudwatchExperimentTagsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.resetKey">resetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.resetValue">resetValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetKey` <a name="resetKey" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.resetKey"></a>

```java
public void resetKey()
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.resetValue"></a>

```java
public void resetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.keyInput">keyInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.valueInput">valueInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.key">key</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.value">value</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags">CloudwatchExperimentTags</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.keyInput"></a>

```java
public java.lang.String getKeyInput();
```

- *Type:* java.lang.String

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.valueInput"></a>

```java
public java.lang.String getValueInput();
```

- *Type:* java.lang.String

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTagsOutputReference.property.internalValue"></a>

```java
public IResolvable|CloudwatchExperimentTags getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTags">CloudwatchExperimentTags</a>

---


### CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference <a name="CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudwatch_experiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference;

new CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.resetRuntimeArn">resetRuntimeArn</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetRuntimeArn` <a name="resetRuntimeArn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.resetRuntimeArn"></a>

```java
public void resetRuntimeArn()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.property.runtimeArnInput">runtimeArnInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.property.runtimeArn">runtimeArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntime">CloudwatchExperimentTargetDefinitionAgentCoreRuntime</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `runtimeArnInput`<sup>Optional</sup> <a name="runtimeArnInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.property.runtimeArnInput"></a>

```java
public java.lang.String getRuntimeArnInput();
```

- *Type:* java.lang.String

---

##### `runtimeArn`<sup>Required</sup> <a name="runtimeArn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.property.runtimeArn"></a>

```java
public java.lang.String getRuntimeArn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference.property.internalValue"></a>

```java
public IResolvable|CloudwatchExperimentTargetDefinitionAgentCoreRuntime getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntime">CloudwatchExperimentTargetDefinitionAgentCoreRuntime</a>

---


### CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference <a name="CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudwatch_experiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference;

new CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.resetBaseUrl">resetBaseUrl</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetBaseUrl` <a name="resetBaseUrl" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.resetBaseUrl"></a>

```java
public void resetBaseUrl()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.property.baseUrlInput">baseUrlInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.property.baseUrl">baseUrl</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpoint">CloudwatchExperimentTargetDefinitionHttpsEndpoint</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `baseUrlInput`<sup>Optional</sup> <a name="baseUrlInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.property.baseUrlInput"></a>

```java
public java.lang.String getBaseUrlInput();
```

- *Type:* java.lang.String

---

##### `baseUrl`<sup>Required</sup> <a name="baseUrl" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.property.baseUrl"></a>

```java
public java.lang.String getBaseUrl();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference.property.internalValue"></a>

```java
public IResolvable|CloudwatchExperimentTargetDefinitionHttpsEndpoint getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpoint">CloudwatchExperimentTargetDefinitionHttpsEndpoint</a>

---


### CloudwatchExperimentTargetDefinitionOutputReference <a name="CloudwatchExperimentTargetDefinitionOutputReference" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudwatch_experiment.CloudwatchExperimentTargetDefinitionOutputReference;

new CloudwatchExperimentTargetDefinitionOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.putAgentCoreRuntime">putAgentCoreRuntime</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.putHttpsEndpoint">putHttpsEndpoint</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.resetAgentCoreRuntime">resetAgentCoreRuntime</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.resetCustom">resetCustom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.resetHttpsEndpoint">resetHttpsEndpoint</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putAgentCoreRuntime` <a name="putAgentCoreRuntime" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.putAgentCoreRuntime"></a>

```java
public void putAgentCoreRuntime(CloudwatchExperimentTargetDefinitionAgentCoreRuntime value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.putAgentCoreRuntime.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntime">CloudwatchExperimentTargetDefinitionAgentCoreRuntime</a>

---

##### `putHttpsEndpoint` <a name="putHttpsEndpoint" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.putHttpsEndpoint"></a>

```java
public void putHttpsEndpoint(CloudwatchExperimentTargetDefinitionHttpsEndpoint value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.putHttpsEndpoint.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpoint">CloudwatchExperimentTargetDefinitionHttpsEndpoint</a>

---

##### `resetAgentCoreRuntime` <a name="resetAgentCoreRuntime" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.resetAgentCoreRuntime"></a>

```java
public void resetAgentCoreRuntime()
```

##### `resetCustom` <a name="resetCustom" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.resetCustom"></a>

```java
public void resetCustom()
```

##### `resetHttpsEndpoint` <a name="resetHttpsEndpoint" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.resetHttpsEndpoint"></a>

```java
public void resetHttpsEndpoint()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.agentCoreRuntime">agentCoreRuntime</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference">CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.httpsEndpoint">httpsEndpoint</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference">CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.agentCoreRuntimeInput">agentCoreRuntimeInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntime">CloudwatchExperimentTargetDefinitionAgentCoreRuntime</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.customInput">customInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.httpsEndpointInput">httpsEndpointInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpoint">CloudwatchExperimentTargetDefinitionHttpsEndpoint</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.custom">custom</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition">CloudwatchExperimentTargetDefinition</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `agentCoreRuntime`<sup>Required</sup> <a name="agentCoreRuntime" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.agentCoreRuntime"></a>

```java
public CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference getAgentCoreRuntime();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference">CloudwatchExperimentTargetDefinitionAgentCoreRuntimeOutputReference</a>

---

##### `httpsEndpoint`<sup>Required</sup> <a name="httpsEndpoint" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.httpsEndpoint"></a>

```java
public CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference getHttpsEndpoint();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference">CloudwatchExperimentTargetDefinitionHttpsEndpointOutputReference</a>

---

##### `agentCoreRuntimeInput`<sup>Optional</sup> <a name="agentCoreRuntimeInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.agentCoreRuntimeInput"></a>

```java
public IResolvable|CloudwatchExperimentTargetDefinitionAgentCoreRuntime getAgentCoreRuntimeInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionAgentCoreRuntime">CloudwatchExperimentTargetDefinitionAgentCoreRuntime</a>

---

##### `customInput`<sup>Optional</sup> <a name="customInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.customInput"></a>

```java
public java.lang.String getCustomInput();
```

- *Type:* java.lang.String

---

##### `httpsEndpointInput`<sup>Optional</sup> <a name="httpsEndpointInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.httpsEndpointInput"></a>

```java
public IResolvable|CloudwatchExperimentTargetDefinitionHttpsEndpoint getHttpsEndpointInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionHttpsEndpoint">CloudwatchExperimentTargetDefinitionHttpsEndpoint</a>

---

##### `custom`<sup>Required</sup> <a name="custom" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.custom"></a>

```java
public java.lang.String getCustom();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference.property.internalValue"></a>

```java
public IResolvable|CloudwatchExperimentTargetDefinition getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition">CloudwatchExperimentTargetDefinition</a>

---


### CloudwatchExperimentTargetOutputReference <a name="CloudwatchExperimentTargetOutputReference" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.cloudwatch_experiment.CloudwatchExperimentTargetOutputReference;

new CloudwatchExperimentTargetOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.putDefinition">putDefinition</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.resetName">resetName</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putDefinition` <a name="putDefinition" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.putDefinition"></a>

```java
public void putDefinition(CloudwatchExperimentTargetDefinition value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.putDefinition.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition">CloudwatchExperimentTargetDefinition</a>

---

##### `resetName` <a name="resetName" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.resetName"></a>

```java
public void resetName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.definition">definition</a></code> | <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference">CloudwatchExperimentTargetDefinitionOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.definitionInput">definitionInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition">CloudwatchExperimentTargetDefinition</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.environmentInput">environmentInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.serviceNameInput">serviceNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.environment">environment</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.serviceName">serviceName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget">CloudwatchExperimentTarget</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `definition`<sup>Required</sup> <a name="definition" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.definition"></a>

```java
public CloudwatchExperimentTargetDefinitionOutputReference getDefinition();
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinitionOutputReference">CloudwatchExperimentTargetDefinitionOutputReference</a>

---

##### `definitionInput`<sup>Optional</sup> <a name="definitionInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.definitionInput"></a>

```java
public IResolvable|CloudwatchExperimentTargetDefinition getDefinitionInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetDefinition">CloudwatchExperimentTargetDefinition</a>

---

##### `environmentInput`<sup>Optional</sup> <a name="environmentInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.environmentInput"></a>

```java
public java.lang.String getEnvironmentInput();
```

- *Type:* java.lang.String

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `serviceNameInput`<sup>Optional</sup> <a name="serviceNameInput" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.serviceNameInput"></a>

```java
public java.lang.String getServiceNameInput();
```

- *Type:* java.lang.String

---

##### `environment`<sup>Required</sup> <a name="environment" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.environment"></a>

```java
public java.lang.String getEnvironment();
```

- *Type:* java.lang.String

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `serviceName`<sup>Required</sup> <a name="serviceName" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.serviceName"></a>

```java
public java.lang.String getServiceName();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTargetOutputReference.property.internalValue"></a>

```java
public IResolvable|CloudwatchExperimentTarget getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.cloudwatchExperiment.CloudwatchExperimentTarget">CloudwatchExperimentTarget</a>

---



