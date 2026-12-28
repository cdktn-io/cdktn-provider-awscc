# `dataAwsccCloudextensionsProfileEntry` Submodule <a name="`dataAwsccCloudextensionsProfileEntry` Submodule" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAwsccCloudextensionsProfileEntry <a name="DataAwsccCloudextensionsProfileEntry" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/cloudextensions_profile_entry | awscc_cloudextensions_profile_entry}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntry;

DataAwsccCloudextensionsProfileEntry.Builder.create(Construct scope, java.lang.String id)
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
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | Uniquely identifies the resource. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.Initializer.parameter.id"></a>

- *Type:* java.lang.String

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/cloudextensions_profile_entry#id | DataAwsccCloudextensionsProfileEntry#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataAwsccCloudextensionsProfileEntry resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.isConstruct"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntry;

DataAwsccCloudextensionsProfileEntry.isConstruct(java.lang.Object x)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.isTerraformElement"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntry;

DataAwsccCloudextensionsProfileEntry.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.isTerraformDataSource"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntry;

DataAwsccCloudextensionsProfileEntry.isTerraformDataSource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.isTerraformDataSource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.generateConfigForImport"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntry;

DataAwsccCloudextensionsProfileEntry.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),DataAwsccCloudextensionsProfileEntry.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a DataAwsccCloudextensionsProfileEntry resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the DataAwsccCloudextensionsProfileEntry to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing DataAwsccCloudextensionsProfileEntry that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/cloudextensions_profile_entry#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the DataAwsccCloudextensionsProfileEntry to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.approve">approve</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.approved">approved</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap">DataAwsccCloudextensionsProfileEntryApprovedMap</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.arn">arn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.description">description</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.effectiveSettings">effectiveSettings</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.executionRole">executionRole</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.extensionDisplayName">extensionDisplayName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.extensionId">extensionId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.inherited">inherited</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference">DataAwsccCloudextensionsProfileEntryInheritedOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.interfaces">interfaces</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList">DataAwsccCloudextensionsProfileEntryInterfacesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.latestVersion">latestVersion</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.profileEntryId">profileEntryId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.profileId">profileId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.profileName">profileName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.resolvedVersion">resolvedVersion</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.settings">settings</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList">DataAwsccCloudextensionsProfileEntryTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.versionPolicy">versionPolicy</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference">DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.idInput">idInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `approve`<sup>Required</sup> <a name="approve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.approve"></a>

```java
public java.util.List<java.lang.String> getApprove();
```

- *Type:* java.util.List<java.lang.String>

---

##### `approved`<sup>Required</sup> <a name="approved" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.approved"></a>

```java
public DataAwsccCloudextensionsProfileEntryApprovedMap getApproved();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap">DataAwsccCloudextensionsProfileEntryApprovedMap</a>

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.arn"></a>

```java
public java.lang.String getArn();
```

- *Type:* java.lang.String

---

##### `description`<sup>Required</sup> <a name="description" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.description"></a>

```java
public java.lang.String getDescription();
```

- *Type:* java.lang.String

---

##### `effectiveSettings`<sup>Required</sup> <a name="effectiveSettings" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.effectiveSettings"></a>

```java
public java.lang.String getEffectiveSettings();
```

- *Type:* java.lang.String

---

##### `executionRole`<sup>Required</sup> <a name="executionRole" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.executionRole"></a>

```java
public java.lang.String getExecutionRole();
```

- *Type:* java.lang.String

---

##### `extensionDisplayName`<sup>Required</sup> <a name="extensionDisplayName" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.extensionDisplayName"></a>

```java
public java.lang.String getExtensionDisplayName();
```

- *Type:* java.lang.String

---

##### `extensionId`<sup>Required</sup> <a name="extensionId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.extensionId"></a>

```java
public java.lang.String getExtensionId();
```

- *Type:* java.lang.String

---

##### `inherited`<sup>Required</sup> <a name="inherited" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.inherited"></a>

```java
public DataAwsccCloudextensionsProfileEntryInheritedOutputReference getInherited();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference">DataAwsccCloudextensionsProfileEntryInheritedOutputReference</a>

---

##### `interfaces`<sup>Required</sup> <a name="interfaces" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.interfaces"></a>

```java
public DataAwsccCloudextensionsProfileEntryInterfacesList getInterfaces();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList">DataAwsccCloudextensionsProfileEntryInterfacesList</a>

---

##### `latestVersion`<sup>Required</sup> <a name="latestVersion" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.latestVersion"></a>

```java
public java.lang.String getLatestVersion();
```

- *Type:* java.lang.String

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `profileEntryId`<sup>Required</sup> <a name="profileEntryId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.profileEntryId"></a>

```java
public java.lang.String getProfileEntryId();
```

- *Type:* java.lang.String

---

##### `profileId`<sup>Required</sup> <a name="profileId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.profileId"></a>

```java
public java.lang.String getProfileId();
```

- *Type:* java.lang.String

---

##### `profileName`<sup>Required</sup> <a name="profileName" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.profileName"></a>

```java
public java.lang.String getProfileName();
```

- *Type:* java.lang.String

---

##### `resolvedVersion`<sup>Required</sup> <a name="resolvedVersion" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.resolvedVersion"></a>

```java
public java.lang.String getResolvedVersion();
```

- *Type:* java.lang.String

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.settings"></a>

```java
public java.lang.String getSettings();
```

- *Type:* java.lang.String

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.tags"></a>

```java
public DataAwsccCloudextensionsProfileEntryTagsList getTags();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList">DataAwsccCloudextensionsProfileEntryTagsList</a>

---

##### `versionPolicy`<sup>Required</sup> <a name="versionPolicy" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.versionPolicy"></a>

```java
public DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference getVersionPolicy();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference">DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference</a>

---

##### `idInput`<sup>Optional</sup> <a name="idInput" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.idInput"></a>

```java
public java.lang.String getIdInput();
```

- *Type:* java.lang.String

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntry.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### DataAwsccCloudextensionsProfileEntryApproved <a name="DataAwsccCloudextensionsProfileEntryApproved" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApproved"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApproved.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryApproved;

DataAwsccCloudextensionsProfileEntryApproved.builder()
    .build();
```


### DataAwsccCloudextensionsProfileEntryApprovedAws <a name="DataAwsccCloudextensionsProfileEntryApprovedAws" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAws"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAws.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryApprovedAws;

DataAwsccCloudextensionsProfileEntryApprovedAws.builder()
    .build();
```


### DataAwsccCloudextensionsProfileEntryApprovedExec <a name="DataAwsccCloudextensionsProfileEntryApprovedExec" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExec"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExec.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryApprovedExec;

DataAwsccCloudextensionsProfileEntryApprovedExec.builder()
    .build();
```


### DataAwsccCloudextensionsProfileEntryApprovedFilesystem <a name="DataAwsccCloudextensionsProfileEntryApprovedFilesystem" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystem"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystem.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryApprovedFilesystem;

DataAwsccCloudextensionsProfileEntryApprovedFilesystem.builder()
    .build();
```


### DataAwsccCloudextensionsProfileEntryConfig <a name="DataAwsccCloudextensionsProfileEntryConfig" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryConfig;

DataAwsccCloudextensionsProfileEntryConfig.builder()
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
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.property.id">id</a></code> | <code>java.lang.String</code> | Uniquely identifies the resource. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryConfig.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/cloudextensions_profile_entry#id | DataAwsccCloudextensionsProfileEntry#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

### DataAwsccCloudextensionsProfileEntryInherited <a name="DataAwsccCloudextensionsProfileEntryInherited" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInherited"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInherited.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryInherited;

DataAwsccCloudextensionsProfileEntryInherited.builder()
    .build();
```


### DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaults <a name="DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaults" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaults"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaults.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaults;

DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaults.builder()
    .build();
```


### DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttp <a name="DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttp" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttp"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttp.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttp;

DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttp.builder()
    .build();
```


### DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication <a name="DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication;

DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication.builder()
    .build();
```


### DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey <a name="DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey;

DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey.builder()
    .build();
```


### DataAwsccCloudextensionsProfileEntryInterfaces <a name="DataAwsccCloudextensionsProfileEntryInterfaces" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfaces"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfaces.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryInterfaces;

DataAwsccCloudextensionsProfileEntryInterfaces.builder()
    .build();
```


### DataAwsccCloudextensionsProfileEntryInterfacesHttp <a name="DataAwsccCloudextensionsProfileEntryInterfacesHttp" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttp"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttp.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryInterfacesHttp;

DataAwsccCloudextensionsProfileEntryInterfacesHttp.builder()
    .build();
```


### DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthentication <a name="DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthentication" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthentication.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthentication;

DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthentication.builder()
    .build();
```


### DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey <a name="DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey;

DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey.builder()
    .build();
```


### DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey <a name="DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey;

DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey.builder()
    .build();
```


### DataAwsccCloudextensionsProfileEntryTags <a name="DataAwsccCloudextensionsProfileEntryTags" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTags.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryTags;

DataAwsccCloudextensionsProfileEntryTags.builder()
    .build();
```


### DataAwsccCloudextensionsProfileEntryVersionPolicy <a name="DataAwsccCloudextensionsProfileEntryVersionPolicy" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicy"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicy.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryVersionPolicy;

DataAwsccCloudextensionsProfileEntryVersionPolicy.builder()
    .build();
```


## Classes <a name="Classes" id="Classes"></a>

### DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference <a name="DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference;

new DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.property.services">services</a></code> | <code>io.cdktn.cdktn.StringListMap</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAws">DataAwsccCloudextensionsProfileEntryApprovedAws</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `services`<sup>Required</sup> <a name="services" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.property.services"></a>

```java
public StringListMap getServices();
```

- *Type:* io.cdktn.cdktn.StringListMap

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference.property.internalValue"></a>

```java
public DataAwsccCloudextensionsProfileEntryApprovedAws getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAws">DataAwsccCloudextensionsProfileEntryApprovedAws</a>

---


### DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference <a name="DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference;

new DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.property.args">args</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.property.command">command</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.property.timeoutInSeconds">timeoutInSeconds</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExec">DataAwsccCloudextensionsProfileEntryApprovedExec</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `args`<sup>Required</sup> <a name="args" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.property.args"></a>

```java
public java.util.List<java.lang.String> getArgs();
```

- *Type:* java.util.List<java.lang.String>

---

##### `command`<sup>Required</sup> <a name="command" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.property.command"></a>

```java
public java.lang.String getCommand();
```

- *Type:* java.lang.String

---

##### `timeoutInSeconds`<sup>Required</sup> <a name="timeoutInSeconds" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.property.timeoutInSeconds"></a>

```java
public java.lang.Number getTimeoutInSeconds();
```

- *Type:* java.lang.Number

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference.property.internalValue"></a>

```java
public DataAwsccCloudextensionsProfileEntryApprovedExec getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExec">DataAwsccCloudextensionsProfileEntryApprovedExec</a>

---


### DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference <a name="DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference;

new DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.property.accessMode">accessMode</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.property.createMode">createMode</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.property.directory">directory</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.property.paths">paths</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystem">DataAwsccCloudextensionsProfileEntryApprovedFilesystem</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `accessMode`<sup>Required</sup> <a name="accessMode" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.property.accessMode"></a>

```java
public java.lang.String getAccessMode();
```

- *Type:* java.lang.String

---

##### `createMode`<sup>Required</sup> <a name="createMode" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.property.createMode"></a>

```java
public java.lang.String getCreateMode();
```

- *Type:* java.lang.String

---

##### `directory`<sup>Required</sup> <a name="directory" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.property.directory"></a>

```java
public java.lang.String getDirectory();
```

- *Type:* java.lang.String

---

##### `paths`<sup>Required</sup> <a name="paths" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.property.paths"></a>

```java
public java.util.List<java.lang.String> getPaths();
```

- *Type:* java.util.List<java.lang.String>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference.property.internalValue"></a>

```java
public DataAwsccCloudextensionsProfileEntryApprovedFilesystem getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystem">DataAwsccCloudextensionsProfileEntryApprovedFilesystem</a>

---


### DataAwsccCloudextensionsProfileEntryApprovedMap <a name="DataAwsccCloudextensionsProfileEntryApprovedMap" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryApprovedMap;

new DataAwsccCloudextensionsProfileEntryApprovedMap(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.get">get</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.get"></a>

```java
public DataAwsccCloudextensionsProfileEntryApprovedOutputReference get(java.lang.String key)
```

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.get.parameter.key"></a>

- *Type:* java.lang.String

the key of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedMap.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---


### DataAwsccCloudextensionsProfileEntryApprovedOutputReference <a name="DataAwsccCloudextensionsProfileEntryApprovedOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference;

new DataAwsccCloudextensionsProfileEntryApprovedOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.String complexObjectKey);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.complexObjectKey">complexObjectKey</a></code> | <code>java.lang.String</code> | the key of this item in the map. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectKey`<sup>Required</sup> <a name="complexObjectKey" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.complexObjectKey"></a>

- *Type:* java.lang.String

the key of this item in the map.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.property.aws">aws</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference">DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.property.exec">exec</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference">DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.property.filesystem">filesystem</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference">DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApproved">DataAwsccCloudextensionsProfileEntryApproved</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `aws`<sup>Required</sup> <a name="aws" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.property.aws"></a>

```java
public DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference getAws();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference">DataAwsccCloudextensionsProfileEntryApprovedAwsOutputReference</a>

---

##### `exec`<sup>Required</sup> <a name="exec" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.property.exec"></a>

```java
public DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference getExec();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference">DataAwsccCloudextensionsProfileEntryApprovedExecOutputReference</a>

---

##### `filesystem`<sup>Required</sup> <a name="filesystem" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.property.filesystem"></a>

```java
public DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference getFilesystem();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference">DataAwsccCloudextensionsProfileEntryApprovedFilesystemOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApprovedOutputReference.property.internalValue"></a>

```java
public DataAwsccCloudextensionsProfileEntryApproved getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryApproved">DataAwsccCloudextensionsProfileEntryApproved</a>

---


### DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference <a name="DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference;

new DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.accessKeyId">accessKeyId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey">DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `accessKeyId`<sup>Required</sup> <a name="accessKeyId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.accessKeyId"></a>

```java
public java.lang.String getAccessKeyId();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.internalValue"></a>

```java
public DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey">DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey</a>

---


### DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference <a name="DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference;

new DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.extensionKey">extensionKey</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference">DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.none">none</a></code> | <code>io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.runtimeCredentials">runtimeCredentials</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication">DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `extensionKey`<sup>Required</sup> <a name="extensionKey" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.extensionKey"></a>

```java
public DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference getExtensionKey();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference">DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference</a>

---

##### `none`<sup>Required</sup> <a name="none" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.none"></a>

```java
public IResolvable getNone();
```

- *Type:* io.cdktn.cdktn.IResolvable

---

##### `runtimeCredentials`<sup>Required</sup> <a name="runtimeCredentials" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.runtimeCredentials"></a>

```java
public java.lang.String getRuntimeCredentials();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.internalValue"></a>

```java
public DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication">DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication</a>

---


### DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference <a name="DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference;

new DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference">DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttp">DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttp</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.authentication"></a>

```java
public DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference getAuthentication();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference">DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.internalValue"></a>

```java
public DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttp getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttp">DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttp</a>

---


### DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference <a name="DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference;

new DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.http">http</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference">DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaults">DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaults</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `http`<sup>Required</sup> <a name="http" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.http"></a>

```java
public DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference getHttp();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference">DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.internalValue"></a>

```java
public DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaults getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaults">DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaults</a>

---


### DataAwsccCloudextensionsProfileEntryInheritedOutputReference <a name="DataAwsccCloudextensionsProfileEntryInheritedOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference;

new DataAwsccCloudextensionsProfileEntryInheritedOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.property.executionRole">executionRole</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.property.interfaceDefaults">interfaceDefaults</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference">DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInherited">DataAwsccCloudextensionsProfileEntryInherited</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `executionRole`<sup>Required</sup> <a name="executionRole" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.property.executionRole"></a>

```java
public java.lang.String getExecutionRole();
```

- *Type:* java.lang.String

---

##### `interfaceDefaults`<sup>Required</sup> <a name="interfaceDefaults" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.property.interfaceDefaults"></a>

```java
public DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference getInterfaceDefaults();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference">DataAwsccCloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInheritedOutputReference.property.internalValue"></a>

```java
public DataAwsccCloudextensionsProfileEntryInherited getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInherited">DataAwsccCloudextensionsProfileEntryInherited</a>

---


### DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference <a name="DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference;

new DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.accessKeyId">accessKeyId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.secretKey">secretKey</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference">DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey">DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `accessKeyId`<sup>Required</sup> <a name="accessKeyId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.accessKeyId"></a>

```java
public java.lang.String getAccessKeyId();
```

- *Type:* java.lang.String

---

##### `secretKey`<sup>Required</sup> <a name="secretKey" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.secretKey"></a>

```java
public DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference getSecretKey();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference">DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.internalValue"></a>

```java
public DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey">DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey</a>

---


### DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference <a name="DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference;

new DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.literal">literal</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.reference">reference</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey">DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `literal`<sup>Required</sup> <a name="literal" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.literal"></a>

```java
public java.lang.String getLiteral();
```

- *Type:* java.lang.String

---

##### `reference`<sup>Required</sup> <a name="reference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.reference"></a>

```java
public java.lang.String getReference();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.internalValue"></a>

```java
public DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey">DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey</a>

---


### DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference <a name="DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference;

new DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.extensionKey">extensionKey</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference">DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.none">none</a></code> | <code>io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.runtimeCredentials">runtimeCredentials</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthentication">DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthentication</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `extensionKey`<sup>Required</sup> <a name="extensionKey" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.extensionKey"></a>

```java
public DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference getExtensionKey();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference">DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference</a>

---

##### `none`<sup>Required</sup> <a name="none" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.none"></a>

```java
public IResolvable getNone();
```

- *Type:* io.cdktn.cdktn.IResolvable

---

##### `runtimeCredentials`<sup>Required</sup> <a name="runtimeCredentials" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.runtimeCredentials"></a>

```java
public java.lang.String getRuntimeCredentials();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.internalValue"></a>

```java
public DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthentication getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthentication">DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthentication</a>

---


### DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference <a name="DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference;

new DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference">DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.property.basePath">basePath</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttp">DataAwsccCloudextensionsProfileEntryInterfacesHttp</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.property.authentication"></a>

```java
public DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference getAuthentication();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference">DataAwsccCloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference</a>

---

##### `basePath`<sup>Required</sup> <a name="basePath" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.property.basePath"></a>

```java
public java.lang.String getBasePath();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference.property.internalValue"></a>

```java
public DataAwsccCloudextensionsProfileEntryInterfacesHttp getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttp">DataAwsccCloudextensionsProfileEntryInterfacesHttp</a>

---


### DataAwsccCloudextensionsProfileEntryInterfacesList <a name="DataAwsccCloudextensionsProfileEntryInterfacesList" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryInterfacesList;

new DataAwsccCloudextensionsProfileEntryInterfacesList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.get"></a>

```java
public DataAwsccCloudextensionsProfileEntryInterfacesOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---


### DataAwsccCloudextensionsProfileEntryInterfacesOutputReference <a name="DataAwsccCloudextensionsProfileEntryInterfacesOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference;

new DataAwsccCloudextensionsProfileEntryInterfacesOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.property.http">http</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference">DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.property.interfaceId">interfaceId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfaces">DataAwsccCloudextensionsProfileEntryInterfaces</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `http`<sup>Required</sup> <a name="http" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.property.http"></a>

```java
public DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference getHttp();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference">DataAwsccCloudextensionsProfileEntryInterfacesHttpOutputReference</a>

---

##### `interfaceId`<sup>Required</sup> <a name="interfaceId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.property.interfaceId"></a>

```java
public java.lang.String getInterfaceId();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfacesOutputReference.property.internalValue"></a>

```java
public DataAwsccCloudextensionsProfileEntryInterfaces getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryInterfaces">DataAwsccCloudextensionsProfileEntryInterfaces</a>

---


### DataAwsccCloudextensionsProfileEntryTagsList <a name="DataAwsccCloudextensionsProfileEntryTagsList" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryTagsList;

new DataAwsccCloudextensionsProfileEntryTagsList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.get"></a>

```java
public DataAwsccCloudextensionsProfileEntryTagsOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---


### DataAwsccCloudextensionsProfileEntryTagsOutputReference <a name="DataAwsccCloudextensionsProfileEntryTagsOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryTagsOutputReference;

new DataAwsccCloudextensionsProfileEntryTagsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.property.key">key</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.property.value">value</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTags">DataAwsccCloudextensionsProfileEntryTags</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTagsOutputReference.property.internalValue"></a>

```java
public DataAwsccCloudextensionsProfileEntryTags getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryTags">DataAwsccCloudextensionsProfileEntryTags</a>

---


### DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference <a name="DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile_entry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference;

new DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.property.updateStrategy">updateStrategy</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.property.versionSelector">versionSelector</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicy">DataAwsccCloudextensionsProfileEntryVersionPolicy</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `updateStrategy`<sup>Required</sup> <a name="updateStrategy" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.property.updateStrategy"></a>

```java
public java.lang.String getUpdateStrategy();
```

- *Type:* java.lang.String

---

##### `versionSelector`<sup>Required</sup> <a name="versionSelector" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.property.versionSelector"></a>

```java
public java.lang.String getVersionSelector();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicyOutputReference.property.internalValue"></a>

```java
public DataAwsccCloudextensionsProfileEntryVersionPolicy getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfileEntry.DataAwsccCloudextensionsProfileEntryVersionPolicy">DataAwsccCloudextensionsProfileEntryVersionPolicy</a>

---



