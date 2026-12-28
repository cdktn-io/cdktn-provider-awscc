# `dataAwsccBedrockDataAutomationProject` Submodule <a name="`dataAwsccBedrockDataAutomationProject` Submodule" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAwsccBedrockDataAutomationProject <a name="DataAwsccBedrockDataAutomationProject" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/bedrock_data_automation_project | awscc_bedrock_data_automation_project}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProject;

DataAwsccBedrockDataAutomationProject.Builder.create(Construct scope, java.lang.String id)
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
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | Uniquely identifies the resource. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.Initializer.parameter.id"></a>

- *Type:* java.lang.String

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/bedrock_data_automation_project#id | DataAwsccBedrockDataAutomationProject#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataAwsccBedrockDataAutomationProject resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.isConstruct"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProject;

DataAwsccBedrockDataAutomationProject.isConstruct(java.lang.Object x)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.isTerraformElement"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProject;

DataAwsccBedrockDataAutomationProject.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.isTerraformDataSource"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProject;

DataAwsccBedrockDataAutomationProject.isTerraformDataSource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.isTerraformDataSource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.generateConfigForImport"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProject;

DataAwsccBedrockDataAutomationProject.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),DataAwsccBedrockDataAutomationProject.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a DataAwsccBedrockDataAutomationProject resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the DataAwsccBedrockDataAutomationProject to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing DataAwsccBedrockDataAutomationProject that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/bedrock_data_automation_project#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the DataAwsccBedrockDataAutomationProject to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.creationTime">creationTime</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.customOutputConfiguration">customOutputConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference">DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.kmsEncryptionContext">kmsEncryptionContext</a></code> | <code>io.cdktn.cdktn.StringMap</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.kmsKeyId">kmsKeyId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.lastModifiedTime">lastModifiedTime</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.overrideConfiguration">overrideConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.projectArn">projectArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.projectDescription">projectDescription</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.projectName">projectName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.projectStage">projectStage</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.projectType">projectType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.standardOutputConfiguration">standardOutputConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.status">status</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsList">DataAwsccBedrockDataAutomationProjectTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.idInput">idInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `creationTime`<sup>Required</sup> <a name="creationTime" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.creationTime"></a>

```java
public java.lang.String getCreationTime();
```

- *Type:* java.lang.String

---

##### `customOutputConfiguration`<sup>Required</sup> <a name="customOutputConfiguration" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.customOutputConfiguration"></a>

```java
public DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference getCustomOutputConfiguration();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference">DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference</a>

---

##### `kmsEncryptionContext`<sup>Required</sup> <a name="kmsEncryptionContext" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.kmsEncryptionContext"></a>

```java
public StringMap getKmsEncryptionContext();
```

- *Type:* io.cdktn.cdktn.StringMap

---

##### `kmsKeyId`<sup>Required</sup> <a name="kmsKeyId" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.kmsKeyId"></a>

```java
public java.lang.String getKmsKeyId();
```

- *Type:* java.lang.String

---

##### `lastModifiedTime`<sup>Required</sup> <a name="lastModifiedTime" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.lastModifiedTime"></a>

```java
public java.lang.String getLastModifiedTime();
```

- *Type:* java.lang.String

---

##### `overrideConfiguration`<sup>Required</sup> <a name="overrideConfiguration" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.overrideConfiguration"></a>

```java
public DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference getOverrideConfiguration();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference</a>

---

##### `projectArn`<sup>Required</sup> <a name="projectArn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.projectArn"></a>

```java
public java.lang.String getProjectArn();
```

- *Type:* java.lang.String

---

##### `projectDescription`<sup>Required</sup> <a name="projectDescription" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.projectDescription"></a>

```java
public java.lang.String getProjectDescription();
```

- *Type:* java.lang.String

---

##### `projectName`<sup>Required</sup> <a name="projectName" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.projectName"></a>

```java
public java.lang.String getProjectName();
```

- *Type:* java.lang.String

---

##### `projectStage`<sup>Required</sup> <a name="projectStage" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.projectStage"></a>

```java
public java.lang.String getProjectStage();
```

- *Type:* java.lang.String

---

##### `projectType`<sup>Required</sup> <a name="projectType" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.projectType"></a>

```java
public java.lang.String getProjectType();
```

- *Type:* java.lang.String

---

##### `standardOutputConfiguration`<sup>Required</sup> <a name="standardOutputConfiguration" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.standardOutputConfiguration"></a>

```java
public DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference getStandardOutputConfiguration();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference</a>

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.tags"></a>

```java
public DataAwsccBedrockDataAutomationProjectTagsList getTags();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsList">DataAwsccBedrockDataAutomationProjectTagsList</a>

---

##### `idInput`<sup>Optional</sup> <a name="idInput" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.idInput"></a>

```java
public java.lang.String getIdInput();
```

- *Type:* java.lang.String

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProject.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### DataAwsccBedrockDataAutomationProjectConfig <a name="DataAwsccBedrockDataAutomationProjectConfig" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectConfig;

DataAwsccBedrockDataAutomationProjectConfig.builder()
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
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectConfig.property.id">id</a></code> | <code>java.lang.String</code> | Uniquely identifies the resource. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectConfig.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

Uniquely identifies the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/data-sources/bedrock_data_automation_project#id | DataAwsccBedrockDataAutomationProject#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

### DataAwsccBedrockDataAutomationProjectCustomOutputConfiguration <a name="DataAwsccBedrockDataAutomationProjectCustomOutputConfiguration" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfiguration.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectCustomOutputConfiguration;

DataAwsccBedrockDataAutomationProjectCustomOutputConfiguration.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprints <a name="DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprints" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprints"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprints.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprints;

DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprints.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectOverrideConfiguration <a name="DataAwsccBedrockDataAutomationProjectOverrideConfiguration" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfiguration.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectOverrideConfiguration;

DataAwsccBedrockDataAutomationProjectOverrideConfiguration.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudio <a name="DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudio" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudio"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudio.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudio;

DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudio.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfiguration <a name="DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfiguration" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfiguration.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfiguration;

DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfiguration.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioModalityProcessing <a name="DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioModalityProcessing" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioModalityProcessing"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioModalityProcessing.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioModalityProcessing;

DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioModalityProcessing.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfiguration <a name="DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfiguration" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfiguration.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfiguration;

DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfiguration.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfiguration <a name="DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfiguration" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfiguration.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfiguration;

DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfiguration.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocument <a name="DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocument" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocument"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocument.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocument;

DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocument.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentModalityProcessing <a name="DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentModalityProcessing" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentModalityProcessing"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentModalityProcessing.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentModalityProcessing;

DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentModalityProcessing.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSensitiveDataConfiguration <a name="DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSensitiveDataConfiguration" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSensitiveDataConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSensitiveDataConfiguration.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSensitiveDataConfiguration;

DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSensitiveDataConfiguration.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSensitiveDataConfigurationPiiEntitiesConfiguration <a name="DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSensitiveDataConfigurationPiiEntitiesConfiguration" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSensitiveDataConfigurationPiiEntitiesConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSensitiveDataConfigurationPiiEntitiesConfiguration.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSensitiveDataConfigurationPiiEntitiesConfiguration;

DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSensitiveDataConfigurationPiiEntitiesConfiguration.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitter <a name="DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitter" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitter"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitter.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitter;

DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitter.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectOverrideConfigurationImage <a name="DataAwsccBedrockDataAutomationProjectOverrideConfigurationImage" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImage"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImage.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImage;

DataAwsccBedrockDataAutomationProjectOverrideConfigurationImage.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageModalityProcessing <a name="DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageModalityProcessing" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageModalityProcessing"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageModalityProcessing.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageModalityProcessing;

DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageModalityProcessing.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageSensitiveDataConfiguration <a name="DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageSensitiveDataConfiguration" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageSensitiveDataConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageSensitiveDataConfiguration.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageSensitiveDataConfiguration;

DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageSensitiveDataConfiguration.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageSensitiveDataConfigurationPiiEntitiesConfiguration <a name="DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageSensitiveDataConfigurationPiiEntitiesConfiguration" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageSensitiveDataConfigurationPiiEntitiesConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageSensitiveDataConfigurationPiiEntitiesConfiguration.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageSensitiveDataConfigurationPiiEntitiesConfiguration;

DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageSensitiveDataConfigurationPiiEntitiesConfiguration.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRouting <a name="DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRouting" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRouting"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRouting.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRouting;

DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRouting.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectOverrideConfigurationVideo <a name="DataAwsccBedrockDataAutomationProjectOverrideConfigurationVideo" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationVideo"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationVideo.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectOverrideConfigurationVideo;

DataAwsccBedrockDataAutomationProjectOverrideConfigurationVideo.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectOverrideConfigurationVideoModalityProcessing <a name="DataAwsccBedrockDataAutomationProjectOverrideConfigurationVideoModalityProcessing" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationVideoModalityProcessing"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationVideoModalityProcessing.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectOverrideConfigurationVideoModalityProcessing;

DataAwsccBedrockDataAutomationProjectOverrideConfigurationVideoModalityProcessing.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectOverrideConfigurationVideoSensitiveDataConfiguration <a name="DataAwsccBedrockDataAutomationProjectOverrideConfigurationVideoSensitiveDataConfiguration" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationVideoSensitiveDataConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationVideoSensitiveDataConfiguration.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectOverrideConfigurationVideoSensitiveDataConfiguration;

DataAwsccBedrockDataAutomationProjectOverrideConfigurationVideoSensitiveDataConfiguration.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectOverrideConfigurationVideoSensitiveDataConfigurationPiiEntitiesConfiguration <a name="DataAwsccBedrockDataAutomationProjectOverrideConfigurationVideoSensitiveDataConfigurationPiiEntitiesConfiguration" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationVideoSensitiveDataConfigurationPiiEntitiesConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationVideoSensitiveDataConfigurationPiiEntitiesConfiguration.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectOverrideConfigurationVideoSensitiveDataConfigurationPiiEntitiesConfiguration;

DataAwsccBedrockDataAutomationProjectOverrideConfigurationVideoSensitiveDataConfigurationPiiEntitiesConfiguration.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectStandardOutputConfiguration <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfiguration" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfiguration.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfiguration;

DataAwsccBedrockDataAutomationProjectStandardOutputConfiguration.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudio <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudio" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudio"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudio.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudio;

DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudio.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtraction <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtraction" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtraction"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtraction.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtraction;

DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtraction.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategory <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategory" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategory"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategory.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategory;

DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategory.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfiguration <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfiguration" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfiguration.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfiguration;

DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfiguration.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscript <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscript" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscript"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscript.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscript;

DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscript.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptChannelLabeling <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptChannelLabeling" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptChannelLabeling"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptChannelLabeling.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptChannelLabeling;

DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptChannelLabeling.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptSpeakerLabeling <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptSpeakerLabeling" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptSpeakerLabeling"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptSpeakerLabeling.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptSpeakerLabeling;

DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptSpeakerLabeling.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeField <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeField" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeField"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeField.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeField;

DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeField.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocument <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocument" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocument"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocument.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocument;

DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocument.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtraction <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtraction" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtraction"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtraction.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtraction;

DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtraction.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionBoundingBox <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionBoundingBox" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionBoundingBox"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionBoundingBox.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionBoundingBox;

DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionBoundingBox.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularity <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularity" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularity"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularity.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularity;

DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularity.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentGenerativeField <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentGenerativeField" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentGenerativeField"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentGenerativeField.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentGenerativeField;

DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentGenerativeField.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormat <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormat" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormat"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormat.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormat;

DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormat.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatAdditionalFileFormat <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatAdditionalFileFormat" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatAdditionalFileFormat"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatAdditionalFileFormat.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatAdditionalFileFormat;

DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatAdditionalFileFormat.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatTextFormat <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatTextFormat" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatTextFormat"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatTextFormat.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatTextFormat;

DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatTextFormat.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImage <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImage" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImage"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImage.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImage;

DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImage.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtraction <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtraction" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtraction"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtraction.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtraction;

DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtraction.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionBoundingBox <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionBoundingBox" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionBoundingBox"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionBoundingBox.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionBoundingBox;

DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionBoundingBox.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionCategory <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionCategory" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionCategory"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionCategory.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionCategory;

DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionCategory.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageGenerativeField <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageGenerativeField" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageGenerativeField"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageGenerativeField.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageGenerativeField;

DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageGenerativeField.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationVideo <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationVideo" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationVideo"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationVideo.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationVideo;

DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationVideo.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationVideoExtraction <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationVideoExtraction" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationVideoExtraction"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationVideoExtraction.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationVideoExtraction;

DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationVideoExtraction.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationVideoExtractionBoundingBox <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationVideoExtractionBoundingBox" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationVideoExtractionBoundingBox"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationVideoExtractionBoundingBox.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationVideoExtractionBoundingBox;

DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationVideoExtractionBoundingBox.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationVideoExtractionCategory <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationVideoExtractionCategory" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationVideoExtractionCategory"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationVideoExtractionCategory.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationVideoExtractionCategory;

DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationVideoExtractionCategory.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationVideoGenerativeField <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationVideoGenerativeField" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationVideoGenerativeField"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationVideoGenerativeField.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationVideoGenerativeField;

DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationVideoGenerativeField.builder()
    .build();
```


### DataAwsccBedrockDataAutomationProjectTags <a name="DataAwsccBedrockDataAutomationProjectTags" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTags.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectTags;

DataAwsccBedrockDataAutomationProjectTags.builder()
    .build();
```


## Classes <a name="Classes" id="Classes"></a>

### DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList <a name="DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList;

new DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList.get"></a>

```java
public DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---


### DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference <a name="DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference;

new DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.property.blueprintArn">blueprintArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.property.blueprintStage">blueprintStage</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.property.blueprintVersion">blueprintVersion</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprints">DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprints</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `blueprintArn`<sup>Required</sup> <a name="blueprintArn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.property.blueprintArn"></a>

```java
public java.lang.String getBlueprintArn();
```

- *Type:* java.lang.String

---

##### `blueprintStage`<sup>Required</sup> <a name="blueprintStage" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.property.blueprintStage"></a>

```java
public java.lang.String getBlueprintStage();
```

- *Type:* java.lang.String

---

##### `blueprintVersion`<sup>Required</sup> <a name="blueprintVersion" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.property.blueprintVersion"></a>

```java
public java.lang.String getBlueprintVersion();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsOutputReference.property.internalValue"></a>

```java
public DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprints getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprints">DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprints</a>

---


### DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference <a name="DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference;

new DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.property.blueprints">blueprints</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList">DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfiguration">DataAwsccBedrockDataAutomationProjectCustomOutputConfiguration</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `blueprints`<sup>Required</sup> <a name="blueprints" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.property.blueprints"></a>

```java
public DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList getBlueprints();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList">DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationBlueprintsList</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfigurationOutputReference.property.internalValue"></a>

```java
public DataAwsccBedrockDataAutomationProjectCustomOutputConfiguration getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectCustomOutputConfiguration">DataAwsccBedrockDataAutomationProjectCustomOutputConfiguration</a>

---


### DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference <a name="DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference;

new DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.property.generativeOutputLanguage">generativeOutputLanguage</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.property.identifyMultipleLanguages">identifyMultipleLanguages</a></code> | <code>io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.property.inputLanguages">inputLanguages</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfiguration">DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfiguration</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `generativeOutputLanguage`<sup>Required</sup> <a name="generativeOutputLanguage" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.property.generativeOutputLanguage"></a>

```java
public java.lang.String getGenerativeOutputLanguage();
```

- *Type:* java.lang.String

---

##### `identifyMultipleLanguages`<sup>Required</sup> <a name="identifyMultipleLanguages" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.property.identifyMultipleLanguages"></a>

```java
public IResolvable getIdentifyMultipleLanguages();
```

- *Type:* io.cdktn.cdktn.IResolvable

---

##### `inputLanguages`<sup>Required</sup> <a name="inputLanguages" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.property.inputLanguages"></a>

```java
public java.util.List<java.lang.String> getInputLanguages();
```

- *Type:* java.util.List<java.lang.String>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference.property.internalValue"></a>

```java
public DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfiguration getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfiguration">DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfiguration</a>

---


### DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference <a name="DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference;

new DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.property.languageConfiguration">languageConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.property.modalityProcessing">modalityProcessing</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.property.sensitiveDataConfiguration">sensitiveDataConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudio">DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudio</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `languageConfiguration`<sup>Required</sup> <a name="languageConfiguration" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.property.languageConfiguration"></a>

```java
public DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference getLanguageConfiguration();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioLanguageConfigurationOutputReference</a>

---

##### `modalityProcessing`<sup>Required</sup> <a name="modalityProcessing" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.property.modalityProcessing"></a>

```java
public DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference getModalityProcessing();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference</a>

---

##### `sensitiveDataConfiguration`<sup>Required</sup> <a name="sensitiveDataConfiguration" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.property.sensitiveDataConfiguration"></a>

```java
public DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference getSensitiveDataConfiguration();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference.property.internalValue"></a>

```java
public DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudio getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudio">DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudio</a>

---


### DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference <a name="DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference;

new DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.property.detectionMode">detectionMode</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.property.detectionScope">detectionScope</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.property.piiEntitiesConfiguration">piiEntitiesConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfiguration">DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfiguration</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `detectionMode`<sup>Required</sup> <a name="detectionMode" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.property.detectionMode"></a>

```java
public java.lang.String getDetectionMode();
```

- *Type:* java.lang.String

---

##### `detectionScope`<sup>Required</sup> <a name="detectionScope" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.property.detectionScope"></a>

```java
public java.util.List<java.lang.String> getDetectionScope();
```

- *Type:* java.util.List<java.lang.String>

---

##### `piiEntitiesConfiguration`<sup>Required</sup> <a name="piiEntitiesConfiguration" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.property.piiEntitiesConfiguration"></a>

```java
public DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference getPiiEntitiesConfiguration();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference.property.internalValue"></a>

```java
public DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfiguration getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfiguration">DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfiguration</a>

---


### DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference <a name="DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference;

new DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.property.piiEntityTypes">piiEntityTypes</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.property.redactionMaskMode">redactionMaskMode</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfiguration">DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfiguration</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `piiEntityTypes`<sup>Required</sup> <a name="piiEntityTypes" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.property.piiEntityTypes"></a>

```java
public java.util.List<java.lang.String> getPiiEntityTypes();
```

- *Type:* java.util.List<java.lang.String>

---

##### `redactionMaskMode`<sup>Required</sup> <a name="redactionMaskMode" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.property.redactionMaskMode"></a>

```java
public java.lang.String getRedactionMaskMode();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfigurationOutputReference.property.internalValue"></a>

```java
public DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfiguration getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfiguration">DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationPiiEntitiesConfiguration</a>

---


### DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference <a name="DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference;

new DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.property.modalityProcessing">modalityProcessing</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.property.sensitiveDataConfiguration">sensitiveDataConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.property.splitter">splitter</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocument">DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocument</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `modalityProcessing`<sup>Required</sup> <a name="modalityProcessing" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.property.modalityProcessing"></a>

```java
public DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference getModalityProcessing();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference</a>

---

##### `sensitiveDataConfiguration`<sup>Required</sup> <a name="sensitiveDataConfiguration" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.property.sensitiveDataConfiguration"></a>

```java
public DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference getSensitiveDataConfiguration();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference</a>

---

##### `splitter`<sup>Required</sup> <a name="splitter" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.property.splitter"></a>

```java
public DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference getSplitter();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference.property.internalValue"></a>

```java
public DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocument getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocument">DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocument</a>

---


### DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference <a name="DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference;

new DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.property.state">state</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitter">DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitter</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `state`<sup>Required</sup> <a name="state" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.property.state"></a>

```java
public java.lang.String getState();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference.property.internalValue"></a>

```java
public DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitter getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitter">DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitter</a>

---


### DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference <a name="DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference;

new DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.property.modalityProcessing">modalityProcessing</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.property.sensitiveDataConfiguration">sensitiveDataConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImage">DataAwsccBedrockDataAutomationProjectOverrideConfigurationImage</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `modalityProcessing`<sup>Required</sup> <a name="modalityProcessing" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.property.modalityProcessing"></a>

```java
public DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference getModalityProcessing();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference</a>

---

##### `sensitiveDataConfiguration`<sup>Required</sup> <a name="sensitiveDataConfiguration" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.property.sensitiveDataConfiguration"></a>

```java
public DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference getSensitiveDataConfiguration();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioSensitiveDataConfigurationOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference.property.internalValue"></a>

```java
public DataAwsccBedrockDataAutomationProjectOverrideConfigurationImage getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImage">DataAwsccBedrockDataAutomationProjectOverrideConfigurationImage</a>

---


### DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference <a name="DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference;

new DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.property.jpeg">jpeg</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.property.mov">mov</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.property.mp4">mp4</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.property.png">png</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRouting">DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRouting</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `jpeg`<sup>Required</sup> <a name="jpeg" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.property.jpeg"></a>

```java
public java.lang.String getJpeg();
```

- *Type:* java.lang.String

---

##### `mov`<sup>Required</sup> <a name="mov" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.property.mov"></a>

```java
public java.lang.String getMov();
```

- *Type:* java.lang.String

---

##### `mp4`<sup>Required</sup> <a name="mp4" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.property.mp4"></a>

```java
public java.lang.String getMp4();
```

- *Type:* java.lang.String

---

##### `png`<sup>Required</sup> <a name="png" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.property.png"></a>

```java
public java.lang.String getPng();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference.property.internalValue"></a>

```java
public DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRouting getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRouting">DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRouting</a>

---


### DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference <a name="DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference;

new DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.property.audio">audio</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.property.document">document</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.property.image">image</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.property.modalityRouting">modalityRouting</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.property.video">video</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfiguration">DataAwsccBedrockDataAutomationProjectOverrideConfiguration</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `audio`<sup>Required</sup> <a name="audio" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.property.audio"></a>

```java
public DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference getAudio();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationAudioOutputReference</a>

---

##### `document`<sup>Required</sup> <a name="document" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.property.document"></a>

```java
public DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference getDocument();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentOutputReference</a>

---

##### `image`<sup>Required</sup> <a name="image" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.property.image"></a>

```java
public DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference getImage();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference</a>

---

##### `modalityRouting`<sup>Required</sup> <a name="modalityRouting" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.property.modalityRouting"></a>

```java
public DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference getModalityRouting();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationModalityRoutingOutputReference</a>

---

##### `video`<sup>Required</sup> <a name="video" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.property.video"></a>

```java
public DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference getVideo();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationImageOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationOutputReference.property.internalValue"></a>

```java
public DataAwsccBedrockDataAutomationProjectOverrideConfiguration getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfiguration">DataAwsccBedrockDataAutomationProjectOverrideConfiguration</a>

---


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference;

new DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.property.state">state</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.property.typeConfiguration">typeConfiguration</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.property.types">types</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategory">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategory</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `state`<sup>Required</sup> <a name="state" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.property.state"></a>

```java
public java.lang.String getState();
```

- *Type:* java.lang.String

---

##### `typeConfiguration`<sup>Required</sup> <a name="typeConfiguration" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.property.typeConfiguration"></a>

```java
public DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference getTypeConfiguration();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference</a>

---

##### `types`<sup>Required</sup> <a name="types" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.property.types"></a>

```java
public java.util.List<java.lang.String> getTypes();
```

- *Type:* java.util.List<java.lang.String>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference.property.internalValue"></a>

```java
public DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategory getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategory">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategory</a>

---


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference;

new DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.property.transcript">transcript</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfiguration">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfiguration</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `transcript`<sup>Required</sup> <a name="transcript" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.property.transcript"></a>

```java
public DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference getTranscript();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationOutputReference.property.internalValue"></a>

```java
public DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfiguration getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfiguration">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfiguration</a>

---


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference;

new DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.property.channelLabeling">channelLabeling</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.property.speakerLabeling">speakerLabeling</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscript">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscript</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `channelLabeling`<sup>Required</sup> <a name="channelLabeling" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.property.channelLabeling"></a>

```java
public DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference getChannelLabeling();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference</a>

---

##### `speakerLabeling`<sup>Required</sup> <a name="speakerLabeling" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.property.speakerLabeling"></a>

```java
public DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference getSpeakerLabeling();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscriptOutputReference.property.internalValue"></a>

```java
public DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscript getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscript">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryTypeConfigurationTranscript</a>

---


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference;

new DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.property.category">category</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtraction">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtraction</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `category`<sup>Required</sup> <a name="category" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.property.category"></a>

```java
public DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference getCategory();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionCategoryOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference.property.internalValue"></a>

```java
public DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtraction getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtraction">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtraction</a>

---


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference;

new DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.property.state">state</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.property.types">types</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeField">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeField</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `state`<sup>Required</sup> <a name="state" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.property.state"></a>

```java
public java.lang.String getState();
```

- *Type:* java.lang.String

---

##### `types`<sup>Required</sup> <a name="types" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.property.types"></a>

```java
public java.util.List<java.lang.String> getTypes();
```

- *Type:* java.util.List<java.lang.String>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference.property.internalValue"></a>

```java
public DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeField getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeField">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeField</a>

---


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference;

new DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.property.extraction">extraction</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.property.generativeField">generativeField</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudio">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudio</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `extraction`<sup>Required</sup> <a name="extraction" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.property.extraction"></a>

```java
public DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference getExtraction();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioExtractionOutputReference</a>

---

##### `generativeField`<sup>Required</sup> <a name="generativeField" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.property.generativeField"></a>

```java
public DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference getGenerativeField();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference.property.internalValue"></a>

```java
public DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudio getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudio">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudio</a>

---


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference;

new DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.property.types">types</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularity">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularity</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `types`<sup>Required</sup> <a name="types" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.property.types"></a>

```java
public java.util.List<java.lang.String> getTypes();
```

- *Type:* java.util.List<java.lang.String>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference.property.internalValue"></a>

```java
public DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularity getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularity">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularity</a>

---


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference;

new DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.property.boundingBox">boundingBox</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.property.granularity">granularity</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtraction">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtraction</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `boundingBox`<sup>Required</sup> <a name="boundingBox" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.property.boundingBox"></a>

```java
public DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference getBoundingBox();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference</a>

---

##### `granularity`<sup>Required</sup> <a name="granularity" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.property.granularity"></a>

```java
public DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference getGranularity();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference.property.internalValue"></a>

```java
public DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtraction getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtraction">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtraction</a>

---


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference;

new DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.property.additionalFileFormat">additionalFileFormat</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.property.textFormat">textFormat</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormat">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormat</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `additionalFileFormat`<sup>Required</sup> <a name="additionalFileFormat" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.property.additionalFileFormat"></a>

```java
public DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference getAdditionalFileFormat();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference</a>

---

##### `textFormat`<sup>Required</sup> <a name="textFormat" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.property.textFormat"></a>

```java
public DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference getTextFormat();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionGranularityOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference.property.internalValue"></a>

```java
public DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormat getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormat">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormat</a>

---


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference;

new DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.property.extraction">extraction</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.property.generativeField">generativeField</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.property.outputFormat">outputFormat</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocument">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocument</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `extraction`<sup>Required</sup> <a name="extraction" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.property.extraction"></a>

```java
public DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference getExtraction();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentExtractionOutputReference</a>

---

##### `generativeField`<sup>Required</sup> <a name="generativeField" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.property.generativeField"></a>

```java
public DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference getGenerativeField();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference</a>

---

##### `outputFormat`<sup>Required</sup> <a name="outputFormat" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.property.outputFormat"></a>

```java
public DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference getOutputFormat();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputFormatOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference.property.internalValue"></a>

```java
public DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocument getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocument">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocument</a>

---


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference;

new DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.property.boundingBox">boundingBox</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.property.category">category</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtraction">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtraction</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `boundingBox`<sup>Required</sup> <a name="boundingBox" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.property.boundingBox"></a>

```java
public DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference getBoundingBox();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference">DataAwsccBedrockDataAutomationProjectOverrideConfigurationDocumentSplitterOutputReference</a>

---

##### `category`<sup>Required</sup> <a name="category" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.property.category"></a>

```java
public DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference getCategory();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference.property.internalValue"></a>

```java
public DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtraction getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtraction">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtraction</a>

---


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference;

new DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.property.extraction">extraction</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.property.generativeField">generativeField</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImage">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImage</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `extraction`<sup>Required</sup> <a name="extraction" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.property.extraction"></a>

```java
public DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference getExtraction();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageExtractionOutputReference</a>

---

##### `generativeField`<sup>Required</sup> <a name="generativeField" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.property.generativeField"></a>

```java
public DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference getGenerativeField();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioGenerativeFieldOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference.property.internalValue"></a>

```java
public DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImage getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImage">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImage</a>

---


### DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference <a name="DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference;

new DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.property.audio">audio</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.property.document">document</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.property.image">image</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.property.video">video</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfiguration">DataAwsccBedrockDataAutomationProjectStandardOutputConfiguration</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `audio`<sup>Required</sup> <a name="audio" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.property.audio"></a>

```java
public DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference getAudio();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationAudioOutputReference</a>

---

##### `document`<sup>Required</sup> <a name="document" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.property.document"></a>

```java
public DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference getDocument();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationDocumentOutputReference</a>

---

##### `image`<sup>Required</sup> <a name="image" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.property.image"></a>

```java
public DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference getImage();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference</a>

---

##### `video`<sup>Required</sup> <a name="video" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.property.video"></a>

```java
public DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference getVideo();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference">DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationImageOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfigurationOutputReference.property.internalValue"></a>

```java
public DataAwsccBedrockDataAutomationProjectStandardOutputConfiguration getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectStandardOutputConfiguration">DataAwsccBedrockDataAutomationProjectStandardOutputConfiguration</a>

---


### DataAwsccBedrockDataAutomationProjectTagsList <a name="DataAwsccBedrockDataAutomationProjectTagsList" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsList.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectTagsList;

new DataAwsccBedrockDataAutomationProjectTagsList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsList.get"></a>

```java
public DataAwsccBedrockDataAutomationProjectTagsOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---


### DataAwsccBedrockDataAutomationProjectTagsOutputReference <a name="DataAwsccBedrockDataAutomationProjectTagsOutputReference" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.data_awscc_bedrock_data_automation_project.DataAwsccBedrockDataAutomationProjectTagsOutputReference;

new DataAwsccBedrockDataAutomationProjectTagsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.property.key">key</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.property.value">value</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTags">DataAwsccBedrockDataAutomationProjectTags</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTagsOutputReference.property.internalValue"></a>

```java
public DataAwsccBedrockDataAutomationProjectTags getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-awscc.dataAwsccBedrockDataAutomationProject.DataAwsccBedrockDataAutomationProjectTags">DataAwsccBedrockDataAutomationProjectTags</a>

---



