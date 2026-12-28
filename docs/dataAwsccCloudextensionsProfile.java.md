# `dataAwsccCloudextensionsProfile` Submodule <a name="`dataAwsccCloudextensionsProfile` Submodule" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAwsccCloudextensionsProfile <a name="DataAwsccCloudextensionsProfile" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/cloudextensions_profile | awscc_cloudextensions_profile}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile.DataAwsccCloudextensionsProfile;

DataAwsccCloudextensionsProfile.Builder.create(Construct scope, java.lang.String id)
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
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | Uniquely identifies the resource. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.Initializer.parameter.id"></a>

- *Type:* java.lang.String

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/cloudextensions_profile#id | DataAwsccCloudextensionsProfile#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataAwsccCloudextensionsProfile resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.isConstruct"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile.DataAwsccCloudextensionsProfile;

DataAwsccCloudextensionsProfile.isConstruct(java.lang.Object x)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.isTerraformElement"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile.DataAwsccCloudextensionsProfile;

DataAwsccCloudextensionsProfile.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.isTerraformDataSource"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile.DataAwsccCloudextensionsProfile;

DataAwsccCloudextensionsProfile.isTerraformDataSource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.isTerraformDataSource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.generateConfigForImport"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile.DataAwsccCloudextensionsProfile;

DataAwsccCloudextensionsProfile.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),DataAwsccCloudextensionsProfile.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a DataAwsccCloudextensionsProfile resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the DataAwsccCloudextensionsProfile to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing DataAwsccCloudextensionsProfile that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/cloudextensions_profile#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the DataAwsccCloudextensionsProfile to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.arn">arn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.description">description</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.entryCount">entryCount</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.extensionDefaults">extensionDefaults</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.profileId">profileId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList">DataAwsccCloudextensionsProfileTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.idInput">idInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.arn"></a>

```java
public java.lang.String getArn();
```

- *Type:* java.lang.String

---

##### `description`<sup>Required</sup> <a name="description" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.description"></a>

```java
public java.lang.String getDescription();
```

- *Type:* java.lang.String

---

##### `entryCount`<sup>Required</sup> <a name="entryCount" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.entryCount"></a>

```java
public java.lang.Number getEntryCount();
```

- *Type:* java.lang.Number

---

##### `extensionDefaults`<sup>Required</sup> <a name="extensionDefaults" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.extensionDefaults"></a>

```java
public DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference getExtensionDefaults();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `profileId`<sup>Required</sup> <a name="profileId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.profileId"></a>

```java
public java.lang.String getProfileId();
```

- *Type:* java.lang.String

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.tags"></a>

```java
public DataAwsccCloudextensionsProfileTagsList getTags();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList">DataAwsccCloudextensionsProfileTagsList</a>

---

##### `idInput`<sup>Optional</sup> <a name="idInput" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.idInput"></a>

```java
public java.lang.String getIdInput();
```

- *Type:* java.lang.String

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfile.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### DataAwsccCloudextensionsProfileConfig <a name="DataAwsccCloudextensionsProfileConfig" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile.DataAwsccCloudextensionsProfileConfig;

DataAwsccCloudextensionsProfileConfig.builder()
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
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.id">id</a></code> | <code>java.lang.String</code> | Uniquely identifies the resource. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileConfig.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/cloudextensions_profile#id | DataAwsccCloudextensionsProfile#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

### DataAwsccCloudextensionsProfileExtensionDefaults <a name="DataAwsccCloudextensionsProfileExtensionDefaults" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaults"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaults.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile.DataAwsccCloudextensionsProfileExtensionDefaults;

DataAwsccCloudextensionsProfileExtensionDefaults.builder()
    .build();
```


### DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaults <a name="DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaults" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaults"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaults.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaults;

DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaults.builder()
    .build();
```


### DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp <a name="DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp;

DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp.builder()
    .build();
```


### DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication <a name="DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication;

DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication.builder()
    .build();
```


### DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey <a name="DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey;

DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey.builder()
    .build();
```


### DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey <a name="DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey;

DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey.builder()
    .build();
```


### DataAwsccCloudextensionsProfileTags <a name="DataAwsccCloudextensionsProfileTags" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTags.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile.DataAwsccCloudextensionsProfileTags;

DataAwsccCloudextensionsProfileTags.builder()
    .build();
```


## Classes <a name="Classes" id="Classes"></a>

### DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference <a name="DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference;

new DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.accessKeyId">accessKeyId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.secretKey">secretKey</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `accessKeyId`<sup>Required</sup> <a name="accessKeyId" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.accessKeyId"></a>

```java
public java.lang.String getAccessKeyId();
```

- *Type:* java.lang.String

---

##### `secretKey`<sup>Required</sup> <a name="secretKey" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.secretKey"></a>

```java
public DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference getSecretKey();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.internalValue"></a>

```java
public DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKey</a>

---


### DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference <a name="DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference;

new DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.literal">literal</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.reference">reference</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `literal`<sup>Required</sup> <a name="literal" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.literal"></a>

```java
public java.lang.String getLiteral();
```

- *Type:* java.lang.String

---

##### `reference`<sup>Required</sup> <a name="reference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.reference"></a>

```java
public java.lang.String getReference();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKeyOutputReference.property.internalValue"></a>

```java
public DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeySecretKey</a>

---


### DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference <a name="DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference;

new DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.extensionKey">extensionKey</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.none">none</a></code> | <code>io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.runtimeCredentials">runtimeCredentials</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `extensionKey`<sup>Required</sup> <a name="extensionKey" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.extensionKey"></a>

```java
public DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference getExtensionKey();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference</a>

---

##### `none`<sup>Required</sup> <a name="none" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.none"></a>

```java
public IResolvable getNone();
```

- *Type:* io.cdktn.cdktn.IResolvable

---

##### `runtimeCredentials`<sup>Required</sup> <a name="runtimeCredentials" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.runtimeCredentials"></a>

```java
public java.lang.String getRuntimeCredentials();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference.property.internalValue"></a>

```java
public DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthentication</a>

---


### DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference <a name="DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference;

new DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.authentication"></a>

```java
public DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference getAuthentication();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpAuthenticationOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference.property.internalValue"></a>

```java
public DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttp</a>

---


### DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference <a name="DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference;

new DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.http">http</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaults">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaults</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `http`<sup>Required</sup> <a name="http" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.http"></a>

```java
public DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference getHttp();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsHttpOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference.property.internalValue"></a>

```java
public DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaults getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaults">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaults</a>

---


### DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference <a name="DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference;

new DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.property.executionRole">executionRole</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.property.interfaceDefaults">interfaceDefaults</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaults">DataAwsccCloudextensionsProfileExtensionDefaults</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `executionRole`<sup>Required</sup> <a name="executionRole" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.property.executionRole"></a>

```java
public java.lang.String getExecutionRole();
```

- *Type:* java.lang.String

---

##### `interfaceDefaults`<sup>Required</sup> <a name="interfaceDefaults" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.property.interfaceDefaults"></a>

```java
public DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference getInterfaceDefaults();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference">DataAwsccCloudextensionsProfileExtensionDefaultsInterfaceDefaultsOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaultsOutputReference.property.internalValue"></a>

```java
public DataAwsccCloudextensionsProfileExtensionDefaults getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileExtensionDefaults">DataAwsccCloudextensionsProfileExtensionDefaults</a>

---


### DataAwsccCloudextensionsProfileTagsList <a name="DataAwsccCloudextensionsProfileTagsList" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile.DataAwsccCloudextensionsProfileTagsList;

new DataAwsccCloudextensionsProfileTagsList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.get"></a>

```java
public DataAwsccCloudextensionsProfileTagsOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---


### DataAwsccCloudextensionsProfileTagsOutputReference <a name="DataAwsccCloudextensionsProfileTagsOutputReference" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_cloudextensions_profile.DataAwsccCloudextensionsProfileTagsOutputReference;

new DataAwsccCloudextensionsProfileTagsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.property.key">key</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.property.value">value</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTags">DataAwsccCloudextensionsProfileTags</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTagsOutputReference.property.internalValue"></a>

```java
public DataAwsccCloudextensionsProfileTags getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccCloudextensionsProfile.DataAwsccCloudextensionsProfileTags">DataAwsccCloudextensionsProfileTags</a>

---



