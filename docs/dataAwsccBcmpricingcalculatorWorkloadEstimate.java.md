# `dataAwsccBcmpricingcalculatorWorkloadEstimate` Submodule <a name="`dataAwsccBcmpricingcalculatorWorkloadEstimate` Submodule" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAwsccBcmpricingcalculatorWorkloadEstimate <a name="DataAwsccBcmpricingcalculatorWorkloadEstimate" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/bcmpricingcalculator_workload_estimate | awscc_bcmpricingcalculator_workload_estimate}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bcmpricingcalculator_workload_estimate.DataAwsccBcmpricingcalculatorWorkloadEstimate;

DataAwsccBcmpricingcalculatorWorkloadEstimate.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .id(java.lang.String)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | Uniquely identifies the resource. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.Initializer.parameter.id"></a>

- *Type:* java.lang.String

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/bcmpricingcalculator_workload_estimate#id | DataAwsccBcmpricingcalculatorWorkloadEstimate#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataAwsccBcmpricingcalculatorWorkloadEstimate resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.isConstruct"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bcmpricingcalculator_workload_estimate.DataAwsccBcmpricingcalculatorWorkloadEstimate;

DataAwsccBcmpricingcalculatorWorkloadEstimate.isConstruct(java.lang.Object x)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.isTerraformElement"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bcmpricingcalculator_workload_estimate.DataAwsccBcmpricingcalculatorWorkloadEstimate;

DataAwsccBcmpricingcalculatorWorkloadEstimate.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.isTerraformDataSource"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bcmpricingcalculator_workload_estimate.DataAwsccBcmpricingcalculatorWorkloadEstimate;

DataAwsccBcmpricingcalculatorWorkloadEstimate.isTerraformDataSource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.isTerraformDataSource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.generateConfigForImport"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bcmpricingcalculator_workload_estimate.DataAwsccBcmpricingcalculatorWorkloadEstimate;

DataAwsccBcmpricingcalculatorWorkloadEstimate.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),DataAwsccBcmpricingcalculatorWorkloadEstimate.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a DataAwsccBcmpricingcalculatorWorkloadEstimate resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the DataAwsccBcmpricingcalculatorWorkloadEstimate to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing DataAwsccBcmpricingcalculatorWorkloadEstimate that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/bcmpricingcalculator_workload_estimate#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the DataAwsccBcmpricingcalculatorWorkloadEstimate to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.arn">arn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.costCurrency">costCurrency</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.createdAt">createdAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.expiresAt">expiresAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.failureMessage">failureMessage</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.rateTimestamp">rateTimestamp</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.rateType">rateType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.status">status</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList">DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.totalCost">totalCost</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.workloadEstimateId">workloadEstimateId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.idInput">idInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.arn"></a>

```java
public java.lang.String getArn();
```

- *Type:* java.lang.String

---

##### `costCurrency`<sup>Required</sup> <a name="costCurrency" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.costCurrency"></a>

```java
public java.lang.String getCostCurrency();
```

- *Type:* java.lang.String

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.createdAt"></a>

```java
public java.lang.String getCreatedAt();
```

- *Type:* java.lang.String

---

##### `expiresAt`<sup>Required</sup> <a name="expiresAt" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.expiresAt"></a>

```java
public java.lang.String getExpiresAt();
```

- *Type:* java.lang.String

---

##### `failureMessage`<sup>Required</sup> <a name="failureMessage" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.failureMessage"></a>

```java
public java.lang.String getFailureMessage();
```

- *Type:* java.lang.String

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `rateTimestamp`<sup>Required</sup> <a name="rateTimestamp" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.rateTimestamp"></a>

```java
public java.lang.String getRateTimestamp();
```

- *Type:* java.lang.String

---

##### `rateType`<sup>Required</sup> <a name="rateType" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.rateType"></a>

```java
public java.lang.String getRateType();
```

- *Type:* java.lang.String

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.tags"></a>

```java
public DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList getTags();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList">DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList</a>

---

##### `totalCost`<sup>Required</sup> <a name="totalCost" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.totalCost"></a>

```java
public java.lang.Number getTotalCost();
```

- *Type:* java.lang.Number

---

##### `workloadEstimateId`<sup>Required</sup> <a name="workloadEstimateId" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.workloadEstimateId"></a>

```java
public java.lang.String getWorkloadEstimateId();
```

- *Type:* java.lang.String

---

##### `idInput`<sup>Optional</sup> <a name="idInput" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.idInput"></a>

```java
public java.lang.String getIdInput();
```

- *Type:* java.lang.String

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimate.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### DataAwsccBcmpricingcalculatorWorkloadEstimateConfig <a name="DataAwsccBcmpricingcalculatorWorkloadEstimateConfig" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bcmpricingcalculator_workload_estimate.DataAwsccBcmpricingcalculatorWorkloadEstimateConfig;

DataAwsccBcmpricingcalculatorWorkloadEstimateConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .id(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateConfig.property.id">id</a></code> | <code>java.lang.String</code> | Uniquely identifies the resource. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateConfig.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/bcmpricingcalculator_workload_estimate#id | DataAwsccBcmpricingcalculatorWorkloadEstimate#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

### DataAwsccBcmpricingcalculatorWorkloadEstimateTags <a name="DataAwsccBcmpricingcalculatorWorkloadEstimateTags" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTags.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bcmpricingcalculator_workload_estimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTags;

DataAwsccBcmpricingcalculatorWorkloadEstimateTags.builder()
    .build();
```


## Classes <a name="Classes" id="Classes"></a>

### DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList <a name="DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bcmpricingcalculator_workload_estimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList;

new DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList.get"></a>

```java
public DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---


### DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference <a name="DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bcmpricingcalculator_workload_estimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference;

new DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.property.key">key</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.property.value">value</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTags">DataAwsccBcmpricingcalculatorWorkloadEstimateTags</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTagsOutputReference.property.internalValue"></a>

```java
public DataAwsccBcmpricingcalculatorWorkloadEstimateTags getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBcmpricingcalculatorWorkloadEstimate.DataAwsccBcmpricingcalculatorWorkloadEstimateTags">DataAwsccBcmpricingcalculatorWorkloadEstimateTags</a>

---



