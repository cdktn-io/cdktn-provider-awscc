# `amplifygen3App` Submodule <a name="`amplifygen3App` Submodule" id="@cdktn/provider-awscc.amplifygen3App"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### Amplifygen3App <a name="Amplifygen3App" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app | awscc_amplifygen3_app}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3App;

Amplifygen3App.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .appName(java.lang.String)
    .previewEnvironment(Amplifygen3AppPreviewEnvironment)
    .productionEnvironment(Amplifygen3AppProductionEnvironment)
//  .backend(Amplifygen3AppBackend)
//  .sourceConfig(Amplifygen3AppSourceConfig)
//  .tags(IResolvable|java.util.List<Amplifygen3AppTags>)
//  .web(Amplifygen3AppWeb)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.appName">appName</a></code> | <code>java.lang.String</code> | The name of the app. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.previewEnvironment">previewEnvironment</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment">Amplifygen3AppPreviewEnvironment</a></code> | Configuration of the app's preview environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.productionEnvironment">productionEnvironment</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment">Amplifygen3AppProductionEnvironment</a></code> | Configuration of the app's production environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.backend">backend</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend">Amplifygen3AppBackend</a></code> | The app's backend. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.sourceConfig">sourceConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig">Amplifygen3AppSourceConfig</a></code> | The Git repository the app builds from. Specify exactly one source. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.tags">tags</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>></code> | Tags to apply to the resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.web">web</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb">Amplifygen3AppWeb</a></code> | Web hosting settings for the app. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `appName`<sup>Required</sup> <a name="appName" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.appName"></a>

- *Type:* java.lang.String

The name of the app.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#app_name | Amplifygen3App#app_name}

---

##### `previewEnvironment`<sup>Required</sup> <a name="previewEnvironment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.previewEnvironment"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment">Amplifygen3AppPreviewEnvironment</a>

Configuration of the app's preview environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#preview_environment | Amplifygen3App#preview_environment}

---

##### `productionEnvironment`<sup>Required</sup> <a name="productionEnvironment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.productionEnvironment"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment">Amplifygen3AppProductionEnvironment</a>

Configuration of the app's production environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#production_environment | Amplifygen3App#production_environment}

---

##### `backend`<sup>Optional</sup> <a name="backend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.backend"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend">Amplifygen3AppBackend</a>

The app's backend.

An empty object adds a backend with default settings. Removing it deletes the backend and its data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#backend | Amplifygen3App#backend}

---

##### `sourceConfig`<sup>Optional</sup> <a name="sourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.sourceConfig"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig">Amplifygen3AppSourceConfig</a>

The Git repository the app builds from. Specify exactly one source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#source_config | Amplifygen3App#source_config}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.tags"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>>

Tags to apply to the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#tags | Amplifygen3App#tags}

---

##### `web`<sup>Optional</sup> <a name="web" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.web"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb">Amplifygen3AppWeb</a>

Web hosting settings for the app.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#web | Amplifygen3App#web}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putBackend">putBackend</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putPreviewEnvironment">putPreviewEnvironment</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putProductionEnvironment">putProductionEnvironment</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putSourceConfig">putSourceConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putTags">putTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putWeb">putWeb</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetBackend">resetBackend</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetSourceConfig">resetSourceConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetTags">resetTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetWeb">resetWeb</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putBackend` <a name="putBackend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putBackend"></a>

```java
public void putBackend(Amplifygen3AppBackend value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putBackend.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend">Amplifygen3AppBackend</a>

---

##### `putPreviewEnvironment` <a name="putPreviewEnvironment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putPreviewEnvironment"></a>

```java
public void putPreviewEnvironment(Amplifygen3AppPreviewEnvironment value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putPreviewEnvironment.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment">Amplifygen3AppPreviewEnvironment</a>

---

##### `putProductionEnvironment` <a name="putProductionEnvironment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putProductionEnvironment"></a>

```java
public void putProductionEnvironment(Amplifygen3AppProductionEnvironment value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putProductionEnvironment.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment">Amplifygen3AppProductionEnvironment</a>

---

##### `putSourceConfig` <a name="putSourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putSourceConfig"></a>

```java
public void putSourceConfig(Amplifygen3AppSourceConfig value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putSourceConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig">Amplifygen3AppSourceConfig</a>

---

##### `putTags` <a name="putTags" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putTags"></a>

```java
public void putTags(IResolvable|java.util.List<Amplifygen3AppTags> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putTags.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>>

---

##### `putWeb` <a name="putWeb" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putWeb"></a>

```java
public void putWeb(Amplifygen3AppWeb value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putWeb.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb">Amplifygen3AppWeb</a>

---

##### `resetBackend` <a name="resetBackend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetBackend"></a>

```java
public void resetBackend()
```

##### `resetSourceConfig` <a name="resetSourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetSourceConfig"></a>

```java
public void resetSourceConfig()
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetTags"></a>

```java
public void resetTags()
```

##### `resetWeb` <a name="resetWeb" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetWeb"></a>

```java
public void resetWeb()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a Amplifygen3App resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.isConstruct"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3App;

Amplifygen3App.isConstruct(java.lang.Object x)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.isTerraformElement"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3App;

Amplifygen3App.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.isTerraformResource"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3App;

Amplifygen3App.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.generateConfigForImport"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3App;

Amplifygen3App.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),Amplifygen3App.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a Amplifygen3App resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the Amplifygen3App to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing Amplifygen3App that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the Amplifygen3App to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.appArn">appArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.backend">backend</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference">Amplifygen3AppBackendOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.createdAt">createdAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.previewEnvironment">previewEnvironment</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference">Amplifygen3AppPreviewEnvironmentOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.productionEnvironment">productionEnvironment</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference">Amplifygen3AppPreviewEnvironmentOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.sourceConfig">sourceConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference">Amplifygen3AppSourceConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList">Amplifygen3AppTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.web">web</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference">Amplifygen3AppWebOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.appNameInput">appNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.backendInput">backendInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend">Amplifygen3AppBackend</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.previewEnvironmentInput">previewEnvironmentInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment">Amplifygen3AppPreviewEnvironment</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.productionEnvironmentInput">productionEnvironmentInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment">Amplifygen3AppProductionEnvironment</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.sourceConfigInput">sourceConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig">Amplifygen3AppSourceConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.tagsInput">tagsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.webInput">webInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb">Amplifygen3AppWeb</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.appName">appName</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `appArn`<sup>Required</sup> <a name="appArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.appArn"></a>

```java
public java.lang.String getAppArn();
```

- *Type:* java.lang.String

---

##### `backend`<sup>Required</sup> <a name="backend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.backend"></a>

```java
public Amplifygen3AppBackendOutputReference getBackend();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference">Amplifygen3AppBackendOutputReference</a>

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.createdAt"></a>

```java
public java.lang.String getCreatedAt();
```

- *Type:* java.lang.String

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `previewEnvironment`<sup>Required</sup> <a name="previewEnvironment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.previewEnvironment"></a>

```java
public Amplifygen3AppPreviewEnvironmentOutputReference getPreviewEnvironment();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference">Amplifygen3AppPreviewEnvironmentOutputReference</a>

---

##### `productionEnvironment`<sup>Required</sup> <a name="productionEnvironment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.productionEnvironment"></a>

```java
public Amplifygen3AppPreviewEnvironmentOutputReference getProductionEnvironment();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference">Amplifygen3AppPreviewEnvironmentOutputReference</a>

---

##### `sourceConfig`<sup>Required</sup> <a name="sourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.sourceConfig"></a>

```java
public Amplifygen3AppSourceConfigOutputReference getSourceConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference">Amplifygen3AppSourceConfigOutputReference</a>

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.tags"></a>

```java
public Amplifygen3AppTagsList getTags();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList">Amplifygen3AppTagsList</a>

---

##### `web`<sup>Required</sup> <a name="web" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.web"></a>

```java
public Amplifygen3AppWebOutputReference getWeb();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference">Amplifygen3AppWebOutputReference</a>

---

##### `appNameInput`<sup>Optional</sup> <a name="appNameInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.appNameInput"></a>

```java
public java.lang.String getAppNameInput();
```

- *Type:* java.lang.String

---

##### `backendInput`<sup>Optional</sup> <a name="backendInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.backendInput"></a>

```java
public IResolvable|Amplifygen3AppBackend getBackendInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend">Amplifygen3AppBackend</a>

---

##### `previewEnvironmentInput`<sup>Optional</sup> <a name="previewEnvironmentInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.previewEnvironmentInput"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironment getPreviewEnvironmentInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment">Amplifygen3AppPreviewEnvironment</a>

---

##### `productionEnvironmentInput`<sup>Optional</sup> <a name="productionEnvironmentInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.productionEnvironmentInput"></a>

```java
public IResolvable|Amplifygen3AppProductionEnvironment getProductionEnvironmentInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment">Amplifygen3AppProductionEnvironment</a>

---

##### `sourceConfigInput`<sup>Optional</sup> <a name="sourceConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.sourceConfigInput"></a>

```java
public IResolvable|Amplifygen3AppSourceConfig getSourceConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig">Amplifygen3AppSourceConfig</a>

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.tagsInput"></a>

```java
public IResolvable|java.util.List<Amplifygen3AppTags> getTagsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>>

---

##### `webInput`<sup>Optional</sup> <a name="webInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.webInput"></a>

```java
public IResolvable|Amplifygen3AppWeb getWebInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb">Amplifygen3AppWeb</a>

---

##### `appName`<sup>Required</sup> <a name="appName" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.appName"></a>

```java
public java.lang.String getAppName();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### Amplifygen3AppBackend <a name="Amplifygen3AppBackend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppBackend;

Amplifygen3AppBackend.builder()
//  .migrationsDirectory(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend.property.migrationsDirectory">migrationsDirectory</a></code> | <code>java.lang.String</code> | Where the migration files are, as a path from the root of the source. |

---

##### `migrationsDirectory`<sup>Optional</sup> <a name="migrationsDirectory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend.property.migrationsDirectory"></a>

```java
public java.lang.String getMigrationsDirectory();
```

- *Type:* java.lang.String

Where the migration files are, as a path from the root of the source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#migrations_directory | Amplifygen3App#migrations_directory}

---

### Amplifygen3AppConfig <a name="Amplifygen3AppConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppConfig;

Amplifygen3AppConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .appName(java.lang.String)
    .previewEnvironment(Amplifygen3AppPreviewEnvironment)
    .productionEnvironment(Amplifygen3AppProductionEnvironment)
//  .backend(Amplifygen3AppBackend)
//  .sourceConfig(Amplifygen3AppSourceConfig)
//  .tags(IResolvable|java.util.List<Amplifygen3AppTags>)
//  .web(Amplifygen3AppWeb)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.appName">appName</a></code> | <code>java.lang.String</code> | The name of the app. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.previewEnvironment">previewEnvironment</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment">Amplifygen3AppPreviewEnvironment</a></code> | Configuration of the app's preview environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.productionEnvironment">productionEnvironment</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment">Amplifygen3AppProductionEnvironment</a></code> | Configuration of the app's production environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.backend">backend</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend">Amplifygen3AppBackend</a></code> | The app's backend. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.sourceConfig">sourceConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig">Amplifygen3AppSourceConfig</a></code> | The Git repository the app builds from. Specify exactly one source. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.tags">tags</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>></code> | Tags to apply to the resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.web">web</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb">Amplifygen3AppWeb</a></code> | Web hosting settings for the app. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `appName`<sup>Required</sup> <a name="appName" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.appName"></a>

```java
public java.lang.String getAppName();
```

- *Type:* java.lang.String

The name of the app.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#app_name | Amplifygen3App#app_name}

---

##### `previewEnvironment`<sup>Required</sup> <a name="previewEnvironment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.previewEnvironment"></a>

```java
public Amplifygen3AppPreviewEnvironment getPreviewEnvironment();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment">Amplifygen3AppPreviewEnvironment</a>

Configuration of the app's preview environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#preview_environment | Amplifygen3App#preview_environment}

---

##### `productionEnvironment`<sup>Required</sup> <a name="productionEnvironment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.productionEnvironment"></a>

```java
public Amplifygen3AppProductionEnvironment getProductionEnvironment();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment">Amplifygen3AppProductionEnvironment</a>

Configuration of the app's production environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#production_environment | Amplifygen3App#production_environment}

---

##### `backend`<sup>Optional</sup> <a name="backend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.backend"></a>

```java
public Amplifygen3AppBackend getBackend();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend">Amplifygen3AppBackend</a>

The app's backend.

An empty object adds a backend with default settings. Removing it deletes the backend and its data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#backend | Amplifygen3App#backend}

---

##### `sourceConfig`<sup>Optional</sup> <a name="sourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.sourceConfig"></a>

```java
public Amplifygen3AppSourceConfig getSourceConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig">Amplifygen3AppSourceConfig</a>

The Git repository the app builds from. Specify exactly one source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#source_config | Amplifygen3App#source_config}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.tags"></a>

```java
public IResolvable|java.util.List<Amplifygen3AppTags> getTags();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>>

Tags to apply to the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#tags | Amplifygen3App#tags}

---

##### `web`<sup>Optional</sup> <a name="web" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.web"></a>

```java
public Amplifygen3AppWeb getWeb();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb">Amplifygen3AppWeb</a>

Web hosting settings for the app.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#web | Amplifygen3App#web}

---

### Amplifygen3AppPreviewEnvironment <a name="Amplifygen3AppPreviewEnvironment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironment;

Amplifygen3AppPreviewEnvironment.builder()
    .environmentRoleArn(java.lang.String)
//  .backend(Amplifygen3AppPreviewEnvironmentBackend)
//  .environmentRolePermissionMode(java.lang.String)
//  .environmentVariables(IResolvable|java.util.List<Amplifygen3AppPreviewEnvironmentEnvironmentVariables>)
//  .gradualRolloutConfig(Amplifygen3AppPreviewEnvironmentGradualRolloutConfig)
//  .networkConfig(Amplifygen3AppPreviewEnvironmentNetworkConfig)
//  .sourceConfig(Amplifygen3AppPreviewEnvironmentSourceConfig)
//  .wafLogConfigs(IResolvable|java.util.List<Amplifygen3AppPreviewEnvironmentWafLogConfigs>)
//  .web(Amplifygen3AppPreviewEnvironmentWeb)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.environmentRoleArn">environmentRoleArn</a></code> | <code>java.lang.String</code> | The ARN of the IAM role that the environment's compute assumes. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.backend">backend</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend">Amplifygen3AppPreviewEnvironmentBackend</a></code> | Backend settings for the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.environmentRolePermissionMode">environmentRolePermissionMode</a></code> | <code>java.lang.String</code> | SCOPED limits the role with session policies; FULL assumes it with its full permissions. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.environmentVariables">environmentVariables</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a>></code> | Environment variables for the environment. Changes take effect on the next deployment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.gradualRolloutConfig">gradualRolloutConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfig</a></code> | How deployments roll out to the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.networkConfig">networkConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig">Amplifygen3AppPreviewEnvironmentNetworkConfig</a></code> | The network connectors that the environment's build and runtime compute use. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.sourceConfig">sourceConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig">Amplifygen3AppPreviewEnvironmentSourceConfig</a></code> | The source configuration of the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.wafLogConfigs">wafLogConfigs</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a>></code> | WAF log delivery settings. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.web">web</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb">Amplifygen3AppPreviewEnvironmentWeb</a></code> | Web hosting settings for the environment. |

---

##### `environmentRoleArn`<sup>Required</sup> <a name="environmentRoleArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.environmentRoleArn"></a>

```java
public java.lang.String getEnvironmentRoleArn();
```

- *Type:* java.lang.String

The ARN of the IAM role that the environment's compute assumes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_role_arn | Amplifygen3App#environment_role_arn}

---

##### `backend`<sup>Optional</sup> <a name="backend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.backend"></a>

```java
public Amplifygen3AppPreviewEnvironmentBackend getBackend();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend">Amplifygen3AppPreviewEnvironmentBackend</a>

Backend settings for the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#backend | Amplifygen3App#backend}

---

##### `environmentRolePermissionMode`<sup>Optional</sup> <a name="environmentRolePermissionMode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.environmentRolePermissionMode"></a>

```java
public java.lang.String getEnvironmentRolePermissionMode();
```

- *Type:* java.lang.String

SCOPED limits the role with session policies; FULL assumes it with its full permissions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_role_permission_mode | Amplifygen3App#environment_role_permission_mode}

---

##### `environmentVariables`<sup>Optional</sup> <a name="environmentVariables" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.environmentVariables"></a>

```java
public IResolvable|java.util.List<Amplifygen3AppPreviewEnvironmentEnvironmentVariables> getEnvironmentVariables();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a>>

Environment variables for the environment. Changes take effect on the next deployment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_variables | Amplifygen3App#environment_variables}

---

##### `gradualRolloutConfig`<sup>Optional</sup> <a name="gradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.gradualRolloutConfig"></a>

```java
public Amplifygen3AppPreviewEnvironmentGradualRolloutConfig getGradualRolloutConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfig</a>

How deployments roll out to the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#gradual_rollout_config | Amplifygen3App#gradual_rollout_config}

---

##### `networkConfig`<sup>Optional</sup> <a name="networkConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.networkConfig"></a>

```java
public Amplifygen3AppPreviewEnvironmentNetworkConfig getNetworkConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig">Amplifygen3AppPreviewEnvironmentNetworkConfig</a>

The network connectors that the environment's build and runtime compute use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#network_config | Amplifygen3App#network_config}

---

##### `sourceConfig`<sup>Optional</sup> <a name="sourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.sourceConfig"></a>

```java
public Amplifygen3AppPreviewEnvironmentSourceConfig getSourceConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig">Amplifygen3AppPreviewEnvironmentSourceConfig</a>

The source configuration of the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#source_config | Amplifygen3App#source_config}

---

##### `wafLogConfigs`<sup>Optional</sup> <a name="wafLogConfigs" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.wafLogConfigs"></a>

```java
public IResolvable|java.util.List<Amplifygen3AppPreviewEnvironmentWafLogConfigs> getWafLogConfigs();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a>>

WAF log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#waf_log_configs | Amplifygen3App#waf_log_configs}

---

##### `web`<sup>Optional</sup> <a name="web" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.web"></a>

```java
public Amplifygen3AppPreviewEnvironmentWeb getWeb();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb">Amplifygen3AppPreviewEnvironmentWeb</a>

Web hosting settings for the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#web | Amplifygen3App#web}

---

### Amplifygen3AppPreviewEnvironmentBackend <a name="Amplifygen3AppPreviewEnvironmentBackend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentBackend;

Amplifygen3AppPreviewEnvironmentBackend.builder()
//  .auth(java.lang.String)
//  .database(Amplifygen3AppPreviewEnvironmentBackendDatabase)
//  .databaseLogConfig(Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend.property.auth">auth</a></code> | <code>java.lang.String</code> | The authentication configuration document. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend.property.database">database</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase">Amplifygen3AppPreviewEnvironmentBackendDatabase</a></code> | Database settings for the environment's backend. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend.property.databaseLogConfig">databaseLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig</a></code> | Database log delivery settings. |

---

##### `auth`<sup>Optional</sup> <a name="auth" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend.property.auth"></a>

```java
public java.lang.String getAuth();
```

- *Type:* java.lang.String

The authentication configuration document.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#auth | Amplifygen3App#auth}

---

##### `database`<sup>Optional</sup> <a name="database" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend.property.database"></a>

```java
public Amplifygen3AppPreviewEnvironmentBackendDatabase getDatabase();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase">Amplifygen3AppPreviewEnvironmentBackendDatabase</a>

Database settings for the environment's backend.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#database | Amplifygen3App#database}

---

##### `databaseLogConfig`<sup>Optional</sup> <a name="databaseLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend.property.databaseLogConfig"></a>

```java
public Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig getDatabaseLogConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig</a>

Database log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#database_log_config | Amplifygen3App#database_log_config}

---

### Amplifygen3AppPreviewEnvironmentBackendDatabase <a name="Amplifygen3AppPreviewEnvironmentBackendDatabase" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentBackendDatabase;

Amplifygen3AppPreviewEnvironmentBackendDatabase.builder()
//  .backupRetentionDays(java.lang.Number)
//  .maxBackendCapacityUnits(java.lang.Number)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase.property.backupRetentionDays">backupRetentionDays</a></code> | <code>java.lang.Number</code> | The number of days to keep database backups. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase.property.maxBackendCapacityUnits">maxBackendCapacityUnits</a></code> | <code>java.lang.Number</code> | The maximum backend capacity units. |

---

##### `backupRetentionDays`<sup>Optional</sup> <a name="backupRetentionDays" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase.property.backupRetentionDays"></a>

```java
public java.lang.Number getBackupRetentionDays();
```

- *Type:* java.lang.Number

The number of days to keep database backups.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#backup_retention_days | Amplifygen3App#backup_retention_days}

---

##### `maxBackendCapacityUnits`<sup>Optional</sup> <a name="maxBackendCapacityUnits" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase.property.maxBackendCapacityUnits"></a>

```java
public java.lang.Number getMaxBackendCapacityUnits();
```

- *Type:* java.lang.Number

The maximum backend capacity units.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#max_backend_capacity_units | Amplifygen3App#max_backend_capacity_units}

---

### Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig <a name="Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig;

Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig.builder()
//  .cloudwatchLogsConfig(Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig)
//  .s3Config(Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig.property.cloudwatchLogsConfig">cloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a></code> | Delivery of database logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig.property.s3Config">s3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config</a></code> | Delivery of database logs to Amazon S3. |

---

##### `cloudwatchLogsConfig`<sup>Optional</sup> <a name="cloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig.property.cloudwatchLogsConfig"></a>

```java
public Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig getCloudwatchLogsConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a>

Delivery of database logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config | Amplifygen3App#cloudwatch_logs_config}

---

##### `s3Config`<sup>Optional</sup> <a name="s3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig.property.s3Config"></a>

```java
public Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config getS3Config();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config</a>

Delivery of database logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config | Amplifygen3App#s3_config}

---

### Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig <a name="Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig;

Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.builder()
//  .samplingRate(java.lang.Number)
//  .status(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.samplingRate">samplingRate</a></code> | <code>java.lang.Number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.status">status</a></code> | <code>java.lang.String</code> | Whether delivery is enabled. |

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.samplingRate"></a>

```java
public java.lang.Number getSamplingRate();
```

- *Type:* java.lang.Number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config <a name="Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config;

Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config.builder()
//  .bucketArn(java.lang.String)
//  .samplingRate(java.lang.Number)
//  .status(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config.property.bucketArn">bucketArn</a></code> | <code>java.lang.String</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config.property.samplingRate">samplingRate</a></code> | <code>java.lang.Number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config.property.status">status</a></code> | <code>java.lang.String</code> | Whether delivery is enabled. |

---

##### `bucketArn`<sup>Optional</sup> <a name="bucketArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config.property.bucketArn"></a>

```java
public java.lang.String getBucketArn();
```

- *Type:* java.lang.String

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn | Amplifygen3App#bucket_arn}

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config.property.samplingRate"></a>

```java
public java.lang.Number getSamplingRate();
```

- *Type:* java.lang.Number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppPreviewEnvironmentEnvironmentVariables <a name="Amplifygen3AppPreviewEnvironmentEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentEnvironmentVariables;

Amplifygen3AppPreviewEnvironmentEnvironmentVariables.builder()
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
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.comment">comment</a></code> | <code>java.lang.String</code> | A comment about the environment variable. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.key">key</a></code> | <code>java.lang.String</code> | The name of the environment variable. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.scope">scope</a></code> | <code>java.lang.String</code> | Where the environment variable is available. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.type">type</a></code> | <code>java.lang.String</code> | Whether the value is plaintext or sensitive. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.value">value</a></code> | <code>java.lang.String</code> | The write-only value of the environment variable. |

---

##### `comment`<sup>Optional</sup> <a name="comment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.comment"></a>

```java
public java.lang.String getComment();
```

- *Type:* java.lang.String

A comment about the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#comment | Amplifygen3App#comment}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

The name of the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#key | Amplifygen3App#key}

---

##### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.scope"></a>

```java
public java.lang.String getScope();
```

- *Type:* java.lang.String

Where the environment variable is available.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#scope | Amplifygen3App#scope}

---

##### `type`<sup>Optional</sup> <a name="type" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.type"></a>

```java
public java.lang.String getType();
```

- *Type:* java.lang.String

Whether the value is plaintext or sensitive.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#type | Amplifygen3App#type}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

The write-only value of the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#value | Amplifygen3App#value}

---

### Amplifygen3AppPreviewEnvironmentGradualRolloutConfig <a name="Amplifygen3AppPreviewEnvironmentGradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig;

Amplifygen3AppPreviewEnvironmentGradualRolloutConfig.builder()
//  .presetConfig(Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig.property.presetConfig">presetConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig</a></code> | A preset gradual rollout strategy. |

---

##### `presetConfig`<sup>Optional</sup> <a name="presetConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig.property.presetConfig"></a>

```java
public Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig getPresetConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig</a>

A preset gradual rollout strategy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#preset_config | Amplifygen3App#preset_config}

---

### Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig <a name="Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig;

Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig.builder()
//  .preset(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig.property.preset">preset</a></code> | <code>java.lang.String</code> | The rollout preset. |

---

##### `preset`<sup>Optional</sup> <a name="preset" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig.property.preset"></a>

```java
public java.lang.String getPreset();
```

- *Type:* java.lang.String

The rollout preset.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#preset | Amplifygen3App#preset}

---

### Amplifygen3AppPreviewEnvironmentNetworkConfig <a name="Amplifygen3AppPreviewEnvironmentNetworkConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentNetworkConfig;

Amplifygen3AppPreviewEnvironmentNetworkConfig.builder()
//  .buildNetworkConnectorArn(java.lang.String)
//  .computeNetworkConnectorArn(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig.property.buildNetworkConnectorArn">buildNetworkConnectorArn</a></code> | <code>java.lang.String</code> | The ARN of the network connector that builds use. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig.property.computeNetworkConnectorArn">computeNetworkConnectorArn</a></code> | <code>java.lang.String</code> | The ARN of the network connector that runtime compute uses. |

---

##### `buildNetworkConnectorArn`<sup>Optional</sup> <a name="buildNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig.property.buildNetworkConnectorArn"></a>

```java
public java.lang.String getBuildNetworkConnectorArn();
```

- *Type:* java.lang.String

The ARN of the network connector that builds use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#build_network_connector_arn | Amplifygen3App#build_network_connector_arn}

---

##### `computeNetworkConnectorArn`<sup>Optional</sup> <a name="computeNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig.property.computeNetworkConnectorArn"></a>

```java
public java.lang.String getComputeNetworkConnectorArn();
```

- *Type:* java.lang.String

The ARN of the network connector that runtime compute uses.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#compute_network_connector_arn | Amplifygen3App#compute_network_connector_arn}

---

### Amplifygen3AppPreviewEnvironmentSourceConfig <a name="Amplifygen3AppPreviewEnvironmentSourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentSourceConfig;

Amplifygen3AppPreviewEnvironmentSourceConfig.builder()
//  .gitSource(Amplifygen3AppPreviewEnvironmentSourceConfigGitSource)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig.property.gitSource">gitSource</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource">Amplifygen3AppPreviewEnvironmentSourceConfigGitSource</a></code> | The Git branches the environment deploys from. |

---

##### `gitSource`<sup>Optional</sup> <a name="gitSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig.property.gitSource"></a>

```java
public Amplifygen3AppPreviewEnvironmentSourceConfigGitSource getGitSource();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource">Amplifygen3AppPreviewEnvironmentSourceConfigGitSource</a>

The Git branches the environment deploys from.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#git_source | Amplifygen3App#git_source}

---

### Amplifygen3AppPreviewEnvironmentSourceConfigGitSource <a name="Amplifygen3AppPreviewEnvironmentSourceConfigGitSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource;

Amplifygen3AppPreviewEnvironmentSourceConfigGitSource.builder()
//  .branchMatchPatterns(java.util.List<java.lang.String>)
//  .deploymentTriggerEvents(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource.property.branchMatchPatterns">branchMatchPatterns</a></code> | <code>java.util.List<java.lang.String></code> | Patterns of the branches that the environment deploys. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource.property.deploymentTriggerEvents">deploymentTriggerEvents</a></code> | <code>java.util.List<java.lang.String></code> | The Git events that start a deployment. |

---

##### `branchMatchPatterns`<sup>Optional</sup> <a name="branchMatchPatterns" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource.property.branchMatchPatterns"></a>

```java
public java.util.List<java.lang.String> getBranchMatchPatterns();
```

- *Type:* java.util.List<java.lang.String>

Patterns of the branches that the environment deploys.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#branch_match_patterns | Amplifygen3App#branch_match_patterns}

---

##### `deploymentTriggerEvents`<sup>Optional</sup> <a name="deploymentTriggerEvents" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource.property.deploymentTriggerEvents"></a>

```java
public java.util.List<java.lang.String> getDeploymentTriggerEvents();
```

- *Type:* java.util.List<java.lang.String>

The Git events that start a deployment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#deployment_trigger_events | Amplifygen3App#deployment_trigger_events}

---

### Amplifygen3AppPreviewEnvironmentWafLogConfigs <a name="Amplifygen3AppPreviewEnvironmentWafLogConfigs" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentWafLogConfigs;

Amplifygen3AppPreviewEnvironmentWafLogConfigs.builder()
//  .cloudwatchLogsConfig(Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig)
//  .s3Config(Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs.property.cloudwatchLogsConfig">cloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig</a></code> | Delivery of WAF logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs.property.s3Config">s3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config</a></code> | Delivery of WAF logs to Amazon S3. |

---

##### `cloudwatchLogsConfig`<sup>Optional</sup> <a name="cloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs.property.cloudwatchLogsConfig"></a>

```java
public Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig getCloudwatchLogsConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig</a>

Delivery of WAF logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config | Amplifygen3App#cloudwatch_logs_config}

---

##### `s3Config`<sup>Optional</sup> <a name="s3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs.property.s3Config"></a>

```java
public Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config getS3Config();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config</a>

Delivery of WAF logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config | Amplifygen3App#s3_config}

---

### Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig <a name="Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig;

Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.builder()
//  .logGroupArn(java.lang.String)
//  .samplingRate(java.lang.Number)
//  .scope(java.lang.String)
//  .status(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.property.logGroupArn">logGroupArn</a></code> | <code>java.lang.String</code> | The ARN of the log group that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.property.samplingRate">samplingRate</a></code> | <code>java.lang.Number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.property.scope">scope</a></code> | <code>java.lang.String</code> | Which requests to log. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.property.status">status</a></code> | <code>java.lang.String</code> | Whether delivery is enabled. |

---

##### `logGroupArn`<sup>Optional</sup> <a name="logGroupArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.property.logGroupArn"></a>

```java
public java.lang.String getLogGroupArn();
```

- *Type:* java.lang.String

The ARN of the log group that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#log_group_arn | Amplifygen3App#log_group_arn}

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.property.samplingRate"></a>

```java
public java.lang.Number getSamplingRate();
```

- *Type:* java.lang.Number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.property.scope"></a>

```java
public java.lang.String getScope();
```

- *Type:* java.lang.String

Which requests to log.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#scope | Amplifygen3App#scope}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config <a name="Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config;

Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.builder()
//  .bucketArn(java.lang.String)
//  .samplingRate(java.lang.Number)
//  .scope(java.lang.String)
//  .status(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.property.bucketArn">bucketArn</a></code> | <code>java.lang.String</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.property.samplingRate">samplingRate</a></code> | <code>java.lang.Number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.property.scope">scope</a></code> | <code>java.lang.String</code> | Which requests to log. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.property.status">status</a></code> | <code>java.lang.String</code> | Whether delivery is enabled. |

---

##### `bucketArn`<sup>Optional</sup> <a name="bucketArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.property.bucketArn"></a>

```java
public java.lang.String getBucketArn();
```

- *Type:* java.lang.String

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn | Amplifygen3App#bucket_arn}

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.property.samplingRate"></a>

```java
public java.lang.Number getSamplingRate();
```

- *Type:* java.lang.Number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.property.scope"></a>

```java
public java.lang.String getScope();
```

- *Type:* java.lang.String

Which requests to log.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#scope | Amplifygen3App#scope}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppPreviewEnvironmentWeb <a name="Amplifygen3AppPreviewEnvironmentWeb" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentWeb;

Amplifygen3AppPreviewEnvironmentWeb.builder()
//  .accessLogConfig(Amplifygen3AppPreviewEnvironmentWebAccessLogConfig)
//  .environmentAliasConfig(Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig)
//  .skewProtectionConfig(Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb.property.accessLogConfig">accessLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfig</a></code> | Access log delivery settings. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb.property.environmentAliasConfig">environmentAliasConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig</a></code> | How the environment alias routes traffic. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb.property.skewProtectionConfig">skewProtectionConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig</a></code> | Skew protection settings. |

---

##### `accessLogConfig`<sup>Optional</sup> <a name="accessLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb.property.accessLogConfig"></a>

```java
public Amplifygen3AppPreviewEnvironmentWebAccessLogConfig getAccessLogConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfig</a>

Access log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#access_log_config | Amplifygen3App#access_log_config}

---

##### `environmentAliasConfig`<sup>Optional</sup> <a name="environmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb.property.environmentAliasConfig"></a>

```java
public Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig getEnvironmentAliasConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig</a>

How the environment alias routes traffic.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_alias_config | Amplifygen3App#environment_alias_config}

---

##### `skewProtectionConfig`<sup>Optional</sup> <a name="skewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb.property.skewProtectionConfig"></a>

```java
public Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig getSkewProtectionConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig</a>

Skew protection settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#skew_protection_config | Amplifygen3App#skew_protection_config}

---

### Amplifygen3AppPreviewEnvironmentWebAccessLogConfig <a name="Amplifygen3AppPreviewEnvironmentWebAccessLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig;

Amplifygen3AppPreviewEnvironmentWebAccessLogConfig.builder()
//  .cloudwatchLogsConfig(Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig)
//  .s3Config(Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig.property.cloudwatchLogsConfig">cloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a></code> | Delivery of access logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig.property.s3Config">s3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config</a></code> | Delivery of access logs to Amazon S3. |

---

##### `cloudwatchLogsConfig`<sup>Optional</sup> <a name="cloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig.property.cloudwatchLogsConfig"></a>

```java
public Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig getCloudwatchLogsConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

Delivery of access logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config | Amplifygen3App#cloudwatch_logs_config}

---

##### `s3Config`<sup>Optional</sup> <a name="s3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig.property.s3Config"></a>

```java
public Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config getS3Config();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config</a>

Delivery of access logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config | Amplifygen3App#s3_config}

---

### Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig <a name="Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig;

Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig.builder()
//  .samplingRate(java.lang.Number)
//  .status(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.samplingRate">samplingRate</a></code> | <code>java.lang.Number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.status">status</a></code> | <code>java.lang.String</code> | Whether delivery is enabled. |

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.samplingRate"></a>

```java
public java.lang.Number getSamplingRate();
```

- *Type:* java.lang.Number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config <a name="Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config;

Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config.builder()
//  .bucketArn(java.lang.String)
//  .samplingRate(java.lang.Number)
//  .status(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config.property.bucketArn">bucketArn</a></code> | <code>java.lang.String</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config.property.samplingRate">samplingRate</a></code> | <code>java.lang.Number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config.property.status">status</a></code> | <code>java.lang.String</code> | Whether delivery is enabled. |

---

##### `bucketArn`<sup>Optional</sup> <a name="bucketArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config.property.bucketArn"></a>

```java
public java.lang.String getBucketArn();
```

- *Type:* java.lang.String

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn | Amplifygen3App#bucket_arn}

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config.property.samplingRate"></a>

```java
public java.lang.Number getSamplingRate();
```

- *Type:* java.lang.Number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig <a name="Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig;

Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig.builder()
//  .routingMode(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig.property.routingMode">routingMode</a></code> | <code>java.lang.String</code> | The routing mode. |

---

##### `routingMode`<sup>Optional</sup> <a name="routingMode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig.property.routingMode"></a>

```java
public java.lang.String getRoutingMode();
```

- *Type:* java.lang.String

The routing mode.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#routing_mode | Amplifygen3App#routing_mode}

---

### Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig <a name="Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig;

Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig.builder()
//  .cookieMaxAgeSeconds(java.lang.Number)
//  .status(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig.property.cookieMaxAgeSeconds">cookieMaxAgeSeconds</a></code> | <code>java.lang.Number</code> | The maximum age of the skew protection cookie, in seconds. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig.property.status">status</a></code> | <code>java.lang.String</code> | Whether skew protection is enabled. |

---

##### `cookieMaxAgeSeconds`<sup>Optional</sup> <a name="cookieMaxAgeSeconds" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig.property.cookieMaxAgeSeconds"></a>

```java
public java.lang.Number getCookieMaxAgeSeconds();
```

- *Type:* java.lang.Number

The maximum age of the skew protection cookie, in seconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cookie_max_age_seconds | Amplifygen3App#cookie_max_age_seconds}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

Whether skew protection is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppProductionEnvironment <a name="Amplifygen3AppProductionEnvironment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppProductionEnvironment;

Amplifygen3AppProductionEnvironment.builder()
    .environmentRoleArn(java.lang.String)
//  .backend(Amplifygen3AppProductionEnvironmentBackend)
//  .environmentRolePermissionMode(java.lang.String)
//  .environmentVariables(IResolvable|java.util.List<Amplifygen3AppProductionEnvironmentEnvironmentVariables>)
//  .gradualRolloutConfig(Amplifygen3AppProductionEnvironmentGradualRolloutConfig)
//  .networkConfig(Amplifygen3AppProductionEnvironmentNetworkConfig)
//  .sourceConfig(Amplifygen3AppProductionEnvironmentSourceConfig)
//  .wafLogConfigs(IResolvable|java.util.List<Amplifygen3AppProductionEnvironmentWafLogConfigs>)
//  .web(Amplifygen3AppProductionEnvironmentWeb)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.environmentRoleArn">environmentRoleArn</a></code> | <code>java.lang.String</code> | The ARN of the IAM role that the environment's compute assumes. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.backend">backend</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend">Amplifygen3AppProductionEnvironmentBackend</a></code> | Backend settings for the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.environmentRolePermissionMode">environmentRolePermissionMode</a></code> | <code>java.lang.String</code> | SCOPED limits the role with session policies; FULL assumes it with its full permissions. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.environmentVariables">environmentVariables</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables">Amplifygen3AppProductionEnvironmentEnvironmentVariables</a>></code> | Environment variables for the environment. Changes take effect on the next deployment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.gradualRolloutConfig">gradualRolloutConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfig">Amplifygen3AppProductionEnvironmentGradualRolloutConfig</a></code> | How deployments roll out to the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.networkConfig">networkConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig">Amplifygen3AppProductionEnvironmentNetworkConfig</a></code> | The network connectors that the environment's build and runtime compute use. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.sourceConfig">sourceConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfig">Amplifygen3AppProductionEnvironmentSourceConfig</a></code> | The source configuration of the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.wafLogConfigs">wafLogConfigs</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs">Amplifygen3AppProductionEnvironmentWafLogConfigs</a>></code> | WAF log delivery settings. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.web">web</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb">Amplifygen3AppProductionEnvironmentWeb</a></code> | Web hosting settings for the environment. |

---

##### `environmentRoleArn`<sup>Required</sup> <a name="environmentRoleArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.environmentRoleArn"></a>

```java
public java.lang.String getEnvironmentRoleArn();
```

- *Type:* java.lang.String

The ARN of the IAM role that the environment's compute assumes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_role_arn | Amplifygen3App#environment_role_arn}

---

##### `backend`<sup>Optional</sup> <a name="backend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.backend"></a>

```java
public Amplifygen3AppProductionEnvironmentBackend getBackend();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend">Amplifygen3AppProductionEnvironmentBackend</a>

Backend settings for the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#backend | Amplifygen3App#backend}

---

##### `environmentRolePermissionMode`<sup>Optional</sup> <a name="environmentRolePermissionMode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.environmentRolePermissionMode"></a>

```java
public java.lang.String getEnvironmentRolePermissionMode();
```

- *Type:* java.lang.String

SCOPED limits the role with session policies; FULL assumes it with its full permissions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_role_permission_mode | Amplifygen3App#environment_role_permission_mode}

---

##### `environmentVariables`<sup>Optional</sup> <a name="environmentVariables" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.environmentVariables"></a>

```java
public IResolvable|java.util.List<Amplifygen3AppProductionEnvironmentEnvironmentVariables> getEnvironmentVariables();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables">Amplifygen3AppProductionEnvironmentEnvironmentVariables</a>>

Environment variables for the environment. Changes take effect on the next deployment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_variables | Amplifygen3App#environment_variables}

---

##### `gradualRolloutConfig`<sup>Optional</sup> <a name="gradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.gradualRolloutConfig"></a>

```java
public Amplifygen3AppProductionEnvironmentGradualRolloutConfig getGradualRolloutConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfig">Amplifygen3AppProductionEnvironmentGradualRolloutConfig</a>

How deployments roll out to the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#gradual_rollout_config | Amplifygen3App#gradual_rollout_config}

---

##### `networkConfig`<sup>Optional</sup> <a name="networkConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.networkConfig"></a>

```java
public Amplifygen3AppProductionEnvironmentNetworkConfig getNetworkConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig">Amplifygen3AppProductionEnvironmentNetworkConfig</a>

The network connectors that the environment's build and runtime compute use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#network_config | Amplifygen3App#network_config}

---

##### `sourceConfig`<sup>Optional</sup> <a name="sourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.sourceConfig"></a>

```java
public Amplifygen3AppProductionEnvironmentSourceConfig getSourceConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfig">Amplifygen3AppProductionEnvironmentSourceConfig</a>

The source configuration of the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#source_config | Amplifygen3App#source_config}

---

##### `wafLogConfigs`<sup>Optional</sup> <a name="wafLogConfigs" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.wafLogConfigs"></a>

```java
public IResolvable|java.util.List<Amplifygen3AppProductionEnvironmentWafLogConfigs> getWafLogConfigs();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs">Amplifygen3AppProductionEnvironmentWafLogConfigs</a>>

WAF log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#waf_log_configs | Amplifygen3App#waf_log_configs}

---

##### `web`<sup>Optional</sup> <a name="web" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.web"></a>

```java
public Amplifygen3AppProductionEnvironmentWeb getWeb();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb">Amplifygen3AppProductionEnvironmentWeb</a>

Web hosting settings for the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#web | Amplifygen3App#web}

---

### Amplifygen3AppProductionEnvironmentBackend <a name="Amplifygen3AppProductionEnvironmentBackend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppProductionEnvironmentBackend;

Amplifygen3AppProductionEnvironmentBackend.builder()
//  .auth(java.lang.String)
//  .database(Amplifygen3AppProductionEnvironmentBackendDatabase)
//  .databaseLogConfig(Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend.property.auth">auth</a></code> | <code>java.lang.String</code> | The authentication configuration document. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend.property.database">database</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase">Amplifygen3AppProductionEnvironmentBackendDatabase</a></code> | Database settings for the environment's backend. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend.property.databaseLogConfig">databaseLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig">Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig</a></code> | Database log delivery settings. |

---

##### `auth`<sup>Optional</sup> <a name="auth" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend.property.auth"></a>

```java
public java.lang.String getAuth();
```

- *Type:* java.lang.String

The authentication configuration document.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#auth | Amplifygen3App#auth}

---

##### `database`<sup>Optional</sup> <a name="database" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend.property.database"></a>

```java
public Amplifygen3AppProductionEnvironmentBackendDatabase getDatabase();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase">Amplifygen3AppProductionEnvironmentBackendDatabase</a>

Database settings for the environment's backend.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#database | Amplifygen3App#database}

---

##### `databaseLogConfig`<sup>Optional</sup> <a name="databaseLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend.property.databaseLogConfig"></a>

```java
public Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig getDatabaseLogConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig">Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig</a>

Database log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#database_log_config | Amplifygen3App#database_log_config}

---

### Amplifygen3AppProductionEnvironmentBackendDatabase <a name="Amplifygen3AppProductionEnvironmentBackendDatabase" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppProductionEnvironmentBackendDatabase;

Amplifygen3AppProductionEnvironmentBackendDatabase.builder()
//  .backupRetentionDays(java.lang.Number)
//  .maxBackendCapacityUnits(java.lang.Number)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase.property.backupRetentionDays">backupRetentionDays</a></code> | <code>java.lang.Number</code> | The number of days to keep database backups. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase.property.maxBackendCapacityUnits">maxBackendCapacityUnits</a></code> | <code>java.lang.Number</code> | The maximum backend capacity units. |

---

##### `backupRetentionDays`<sup>Optional</sup> <a name="backupRetentionDays" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase.property.backupRetentionDays"></a>

```java
public java.lang.Number getBackupRetentionDays();
```

- *Type:* java.lang.Number

The number of days to keep database backups.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#backup_retention_days | Amplifygen3App#backup_retention_days}

---

##### `maxBackendCapacityUnits`<sup>Optional</sup> <a name="maxBackendCapacityUnits" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase.property.maxBackendCapacityUnits"></a>

```java
public java.lang.Number getMaxBackendCapacityUnits();
```

- *Type:* java.lang.Number

The maximum backend capacity units.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#max_backend_capacity_units | Amplifygen3App#max_backend_capacity_units}

---

### Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig <a name="Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig;

Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig.builder()
//  .cloudwatchLogsConfig(Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig)
//  .s3Config(Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig.property.cloudwatchLogsConfig">cloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a></code> | Delivery of database logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig.property.s3Config">s3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config</a></code> | Delivery of database logs to Amazon S3. |

---

##### `cloudwatchLogsConfig`<sup>Optional</sup> <a name="cloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig.property.cloudwatchLogsConfig"></a>

```java
public Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig getCloudwatchLogsConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a>

Delivery of database logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config | Amplifygen3App#cloudwatch_logs_config}

---

##### `s3Config`<sup>Optional</sup> <a name="s3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig.property.s3Config"></a>

```java
public Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config getS3Config();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config</a>

Delivery of database logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config | Amplifygen3App#s3_config}

---

### Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig <a name="Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig;

Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.builder()
//  .samplingRate(java.lang.Number)
//  .status(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.samplingRate">samplingRate</a></code> | <code>java.lang.Number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.status">status</a></code> | <code>java.lang.String</code> | Whether delivery is enabled. |

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.samplingRate"></a>

```java
public java.lang.Number getSamplingRate();
```

- *Type:* java.lang.Number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config <a name="Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config;

Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config.builder()
//  .bucketArn(java.lang.String)
//  .samplingRate(java.lang.Number)
//  .status(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config.property.bucketArn">bucketArn</a></code> | <code>java.lang.String</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config.property.samplingRate">samplingRate</a></code> | <code>java.lang.Number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config.property.status">status</a></code> | <code>java.lang.String</code> | Whether delivery is enabled. |

---

##### `bucketArn`<sup>Optional</sup> <a name="bucketArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config.property.bucketArn"></a>

```java
public java.lang.String getBucketArn();
```

- *Type:* java.lang.String

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn | Amplifygen3App#bucket_arn}

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config.property.samplingRate"></a>

```java
public java.lang.Number getSamplingRate();
```

- *Type:* java.lang.Number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppProductionEnvironmentEnvironmentVariables <a name="Amplifygen3AppProductionEnvironmentEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppProductionEnvironmentEnvironmentVariables;

Amplifygen3AppProductionEnvironmentEnvironmentVariables.builder()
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
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.comment">comment</a></code> | <code>java.lang.String</code> | A comment about the environment variable. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.key">key</a></code> | <code>java.lang.String</code> | The name of the environment variable. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.scope">scope</a></code> | <code>java.lang.String</code> | Where the environment variable is available. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.type">type</a></code> | <code>java.lang.String</code> | Whether the value is plaintext or sensitive. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.value">value</a></code> | <code>java.lang.String</code> | The write-only value of the environment variable. |

---

##### `comment`<sup>Optional</sup> <a name="comment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.comment"></a>

```java
public java.lang.String getComment();
```

- *Type:* java.lang.String

A comment about the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#comment | Amplifygen3App#comment}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

The name of the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#key | Amplifygen3App#key}

---

##### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.scope"></a>

```java
public java.lang.String getScope();
```

- *Type:* java.lang.String

Where the environment variable is available.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#scope | Amplifygen3App#scope}

---

##### `type`<sup>Optional</sup> <a name="type" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.type"></a>

```java
public java.lang.String getType();
```

- *Type:* java.lang.String

Whether the value is plaintext or sensitive.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#type | Amplifygen3App#type}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

The write-only value of the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#value | Amplifygen3App#value}

---

### Amplifygen3AppProductionEnvironmentGradualRolloutConfig <a name="Amplifygen3AppProductionEnvironmentGradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppProductionEnvironmentGradualRolloutConfig;

Amplifygen3AppProductionEnvironmentGradualRolloutConfig.builder()
//  .presetConfig(Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfig.property.presetConfig">presetConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig</a></code> | A preset gradual rollout strategy. |

---

##### `presetConfig`<sup>Optional</sup> <a name="presetConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfig.property.presetConfig"></a>

```java
public Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig getPresetConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig</a>

A preset gradual rollout strategy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#preset_config | Amplifygen3App#preset_config}

---

### Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig <a name="Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig;

Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig.builder()
//  .preset(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig.property.preset">preset</a></code> | <code>java.lang.String</code> | The rollout preset. |

---

##### `preset`<sup>Optional</sup> <a name="preset" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig.property.preset"></a>

```java
public java.lang.String getPreset();
```

- *Type:* java.lang.String

The rollout preset.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#preset | Amplifygen3App#preset}

---

### Amplifygen3AppProductionEnvironmentNetworkConfig <a name="Amplifygen3AppProductionEnvironmentNetworkConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppProductionEnvironmentNetworkConfig;

Amplifygen3AppProductionEnvironmentNetworkConfig.builder()
//  .buildNetworkConnectorArn(java.lang.String)
//  .computeNetworkConnectorArn(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig.property.buildNetworkConnectorArn">buildNetworkConnectorArn</a></code> | <code>java.lang.String</code> | The ARN of the network connector that builds use. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig.property.computeNetworkConnectorArn">computeNetworkConnectorArn</a></code> | <code>java.lang.String</code> | The ARN of the network connector that runtime compute uses. |

---

##### `buildNetworkConnectorArn`<sup>Optional</sup> <a name="buildNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig.property.buildNetworkConnectorArn"></a>

```java
public java.lang.String getBuildNetworkConnectorArn();
```

- *Type:* java.lang.String

The ARN of the network connector that builds use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#build_network_connector_arn | Amplifygen3App#build_network_connector_arn}

---

##### `computeNetworkConnectorArn`<sup>Optional</sup> <a name="computeNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig.property.computeNetworkConnectorArn"></a>

```java
public java.lang.String getComputeNetworkConnectorArn();
```

- *Type:* java.lang.String

The ARN of the network connector that runtime compute uses.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#compute_network_connector_arn | Amplifygen3App#compute_network_connector_arn}

---

### Amplifygen3AppProductionEnvironmentSourceConfig <a name="Amplifygen3AppProductionEnvironmentSourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppProductionEnvironmentSourceConfig;

Amplifygen3AppProductionEnvironmentSourceConfig.builder()
//  .gitSource(Amplifygen3AppProductionEnvironmentSourceConfigGitSource)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfig.property.gitSource">gitSource</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource">Amplifygen3AppProductionEnvironmentSourceConfigGitSource</a></code> | The Git branches the environment deploys from. |

---

##### `gitSource`<sup>Optional</sup> <a name="gitSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfig.property.gitSource"></a>

```java
public Amplifygen3AppProductionEnvironmentSourceConfigGitSource getGitSource();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource">Amplifygen3AppProductionEnvironmentSourceConfigGitSource</a>

The Git branches the environment deploys from.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#git_source | Amplifygen3App#git_source}

---

### Amplifygen3AppProductionEnvironmentSourceConfigGitSource <a name="Amplifygen3AppProductionEnvironmentSourceConfigGitSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppProductionEnvironmentSourceConfigGitSource;

Amplifygen3AppProductionEnvironmentSourceConfigGitSource.builder()
//  .branchMatchPatterns(java.util.List<java.lang.String>)
//  .deploymentTriggerEvents(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource.property.branchMatchPatterns">branchMatchPatterns</a></code> | <code>java.util.List<java.lang.String></code> | Patterns of the branches that the environment deploys. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource.property.deploymentTriggerEvents">deploymentTriggerEvents</a></code> | <code>java.util.List<java.lang.String></code> | The Git events that start a deployment. |

---

##### `branchMatchPatterns`<sup>Optional</sup> <a name="branchMatchPatterns" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource.property.branchMatchPatterns"></a>

```java
public java.util.List<java.lang.String> getBranchMatchPatterns();
```

- *Type:* java.util.List<java.lang.String>

Patterns of the branches that the environment deploys.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#branch_match_patterns | Amplifygen3App#branch_match_patterns}

---

##### `deploymentTriggerEvents`<sup>Optional</sup> <a name="deploymentTriggerEvents" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource.property.deploymentTriggerEvents"></a>

```java
public java.util.List<java.lang.String> getDeploymentTriggerEvents();
```

- *Type:* java.util.List<java.lang.String>

The Git events that start a deployment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#deployment_trigger_events | Amplifygen3App#deployment_trigger_events}

---

### Amplifygen3AppProductionEnvironmentWafLogConfigs <a name="Amplifygen3AppProductionEnvironmentWafLogConfigs" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppProductionEnvironmentWafLogConfigs;

Amplifygen3AppProductionEnvironmentWafLogConfigs.builder()
//  .cloudwatchLogsConfig(Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig)
//  .s3Config(Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs.property.cloudwatchLogsConfig">cloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig</a></code> | Delivery of WAF logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs.property.s3Config">s3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config">Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config</a></code> | Delivery of WAF logs to Amazon S3. |

---

##### `cloudwatchLogsConfig`<sup>Optional</sup> <a name="cloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs.property.cloudwatchLogsConfig"></a>

```java
public Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig getCloudwatchLogsConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig</a>

Delivery of WAF logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config | Amplifygen3App#cloudwatch_logs_config}

---

##### `s3Config`<sup>Optional</sup> <a name="s3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs.property.s3Config"></a>

```java
public Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config getS3Config();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config">Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config</a>

Delivery of WAF logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config | Amplifygen3App#s3_config}

---

### Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig <a name="Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig;

Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.builder()
//  .logGroupArn(java.lang.String)
//  .samplingRate(java.lang.Number)
//  .scope(java.lang.String)
//  .status(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.property.logGroupArn">logGroupArn</a></code> | <code>java.lang.String</code> | The ARN of the log group that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.property.samplingRate">samplingRate</a></code> | <code>java.lang.Number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.property.scope">scope</a></code> | <code>java.lang.String</code> | Which requests to log. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.property.status">status</a></code> | <code>java.lang.String</code> | Whether delivery is enabled. |

---

##### `logGroupArn`<sup>Optional</sup> <a name="logGroupArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.property.logGroupArn"></a>

```java
public java.lang.String getLogGroupArn();
```

- *Type:* java.lang.String

The ARN of the log group that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#log_group_arn | Amplifygen3App#log_group_arn}

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.property.samplingRate"></a>

```java
public java.lang.Number getSamplingRate();
```

- *Type:* java.lang.Number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.property.scope"></a>

```java
public java.lang.String getScope();
```

- *Type:* java.lang.String

Which requests to log.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#scope | Amplifygen3App#scope}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config <a name="Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config;

Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.builder()
//  .bucketArn(java.lang.String)
//  .samplingRate(java.lang.Number)
//  .scope(java.lang.String)
//  .status(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.property.bucketArn">bucketArn</a></code> | <code>java.lang.String</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.property.samplingRate">samplingRate</a></code> | <code>java.lang.Number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.property.scope">scope</a></code> | <code>java.lang.String</code> | Which requests to log. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.property.status">status</a></code> | <code>java.lang.String</code> | Whether delivery is enabled. |

---

##### `bucketArn`<sup>Optional</sup> <a name="bucketArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.property.bucketArn"></a>

```java
public java.lang.String getBucketArn();
```

- *Type:* java.lang.String

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn | Amplifygen3App#bucket_arn}

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.property.samplingRate"></a>

```java
public java.lang.Number getSamplingRate();
```

- *Type:* java.lang.Number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.property.scope"></a>

```java
public java.lang.String getScope();
```

- *Type:* java.lang.String

Which requests to log.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#scope | Amplifygen3App#scope}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppProductionEnvironmentWeb <a name="Amplifygen3AppProductionEnvironmentWeb" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppProductionEnvironmentWeb;

Amplifygen3AppProductionEnvironmentWeb.builder()
//  .accessLogConfig(Amplifygen3AppProductionEnvironmentWebAccessLogConfig)
//  .environmentAliasConfig(Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig)
//  .skewProtectionConfig(Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb.property.accessLogConfig">accessLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig">Amplifygen3AppProductionEnvironmentWebAccessLogConfig</a></code> | Access log delivery settings. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb.property.environmentAliasConfig">environmentAliasConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig</a></code> | How the environment alias routes traffic. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb.property.skewProtectionConfig">skewProtectionConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig">Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig</a></code> | Skew protection settings. |

---

##### `accessLogConfig`<sup>Optional</sup> <a name="accessLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb.property.accessLogConfig"></a>

```java
public Amplifygen3AppProductionEnvironmentWebAccessLogConfig getAccessLogConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig">Amplifygen3AppProductionEnvironmentWebAccessLogConfig</a>

Access log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#access_log_config | Amplifygen3App#access_log_config}

---

##### `environmentAliasConfig`<sup>Optional</sup> <a name="environmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb.property.environmentAliasConfig"></a>

```java
public Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig getEnvironmentAliasConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig</a>

How the environment alias routes traffic.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_alias_config | Amplifygen3App#environment_alias_config}

---

##### `skewProtectionConfig`<sup>Optional</sup> <a name="skewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb.property.skewProtectionConfig"></a>

```java
public Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig getSkewProtectionConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig">Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig</a>

Skew protection settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#skew_protection_config | Amplifygen3App#skew_protection_config}

---

### Amplifygen3AppProductionEnvironmentWebAccessLogConfig <a name="Amplifygen3AppProductionEnvironmentWebAccessLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppProductionEnvironmentWebAccessLogConfig;

Amplifygen3AppProductionEnvironmentWebAccessLogConfig.builder()
//  .cloudwatchLogsConfig(Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig)
//  .s3Config(Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig.property.cloudwatchLogsConfig">cloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a></code> | Delivery of access logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig.property.s3Config">s3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config</a></code> | Delivery of access logs to Amazon S3. |

---

##### `cloudwatchLogsConfig`<sup>Optional</sup> <a name="cloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig.property.cloudwatchLogsConfig"></a>

```java
public Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig getCloudwatchLogsConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

Delivery of access logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config | Amplifygen3App#cloudwatch_logs_config}

---

##### `s3Config`<sup>Optional</sup> <a name="s3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig.property.s3Config"></a>

```java
public Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config getS3Config();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config</a>

Delivery of access logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config | Amplifygen3App#s3_config}

---

### Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig <a name="Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig;

Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig.builder()
//  .samplingRate(java.lang.Number)
//  .status(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.samplingRate">samplingRate</a></code> | <code>java.lang.Number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.status">status</a></code> | <code>java.lang.String</code> | Whether delivery is enabled. |

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.samplingRate"></a>

```java
public java.lang.Number getSamplingRate();
```

- *Type:* java.lang.Number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config <a name="Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config;

Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config.builder()
//  .bucketArn(java.lang.String)
//  .samplingRate(java.lang.Number)
//  .status(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config.property.bucketArn">bucketArn</a></code> | <code>java.lang.String</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config.property.samplingRate">samplingRate</a></code> | <code>java.lang.Number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config.property.status">status</a></code> | <code>java.lang.String</code> | Whether delivery is enabled. |

---

##### `bucketArn`<sup>Optional</sup> <a name="bucketArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config.property.bucketArn"></a>

```java
public java.lang.String getBucketArn();
```

- *Type:* java.lang.String

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn | Amplifygen3App#bucket_arn}

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config.property.samplingRate"></a>

```java
public java.lang.Number getSamplingRate();
```

- *Type:* java.lang.Number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig <a name="Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig;

Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig.builder()
//  .routingMode(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig.property.routingMode">routingMode</a></code> | <code>java.lang.String</code> | The routing mode. |

---

##### `routingMode`<sup>Optional</sup> <a name="routingMode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig.property.routingMode"></a>

```java
public java.lang.String getRoutingMode();
```

- *Type:* java.lang.String

The routing mode.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#routing_mode | Amplifygen3App#routing_mode}

---

### Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig <a name="Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig;

Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig.builder()
//  .cookieMaxAgeSeconds(java.lang.Number)
//  .status(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig.property.cookieMaxAgeSeconds">cookieMaxAgeSeconds</a></code> | <code>java.lang.Number</code> | The maximum age of the skew protection cookie, in seconds. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig.property.status">status</a></code> | <code>java.lang.String</code> | Whether skew protection is enabled. |

---

##### `cookieMaxAgeSeconds`<sup>Optional</sup> <a name="cookieMaxAgeSeconds" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig.property.cookieMaxAgeSeconds"></a>

```java
public java.lang.Number getCookieMaxAgeSeconds();
```

- *Type:* java.lang.Number

The maximum age of the skew protection cookie, in seconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cookie_max_age_seconds | Amplifygen3App#cookie_max_age_seconds}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

Whether skew protection is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppSourceConfig <a name="Amplifygen3AppSourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppSourceConfig;

Amplifygen3AppSourceConfig.builder()
//  .gitHubSource(Amplifygen3AppSourceConfigGitHubSource)
//  .gitLabSource(Amplifygen3AppSourceConfigGitLabSource)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig.property.gitHubSource">gitHubSource</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource">Amplifygen3AppSourceConfigGitHubSource</a></code> | A GitHub repository source. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig.property.gitLabSource">gitLabSource</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource">Amplifygen3AppSourceConfigGitLabSource</a></code> | A GitLab repository source. |

---

##### `gitHubSource`<sup>Optional</sup> <a name="gitHubSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig.property.gitHubSource"></a>

```java
public Amplifygen3AppSourceConfigGitHubSource getGitHubSource();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource">Amplifygen3AppSourceConfigGitHubSource</a>

A GitHub repository source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#git_hub_source | Amplifygen3App#git_hub_source}

---

##### `gitLabSource`<sup>Optional</sup> <a name="gitLabSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig.property.gitLabSource"></a>

```java
public Amplifygen3AppSourceConfigGitLabSource getGitLabSource();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource">Amplifygen3AppSourceConfigGitLabSource</a>

A GitLab repository source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#git_lab_source | Amplifygen3App#git_lab_source}

---

### Amplifygen3AppSourceConfigGitHubSource <a name="Amplifygen3AppSourceConfigGitHubSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppSourceConfigGitHubSource;

Amplifygen3AppSourceConfigGitHubSource.builder()
//  .productionBranch(java.lang.String)
//  .repositoryUrl(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource.property.productionBranch">productionBranch</a></code> | <code>java.lang.String</code> | The branch that the production environment deploys. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource.property.repositoryUrl">repositoryUrl</a></code> | <code>java.lang.String</code> | The URL of the repository. |

---

##### `productionBranch`<sup>Optional</sup> <a name="productionBranch" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource.property.productionBranch"></a>

```java
public java.lang.String getProductionBranch();
```

- *Type:* java.lang.String

The branch that the production environment deploys.

CreateApp uses it only to set the branch patterns of the production and preview environments; the app does not keep it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#production_branch | Amplifygen3App#production_branch}

---

##### `repositoryUrl`<sup>Optional</sup> <a name="repositoryUrl" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource.property.repositoryUrl"></a>

```java
public java.lang.String getRepositoryUrl();
```

- *Type:* java.lang.String

The URL of the repository.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#repository_url | Amplifygen3App#repository_url}

---

### Amplifygen3AppSourceConfigGitLabSource <a name="Amplifygen3AppSourceConfigGitLabSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppSourceConfigGitLabSource;

Amplifygen3AppSourceConfigGitLabSource.builder()
//  .owner(java.lang.String)
//  .productionBranch(java.lang.String)
//  .repositoryUrl(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource.property.owner">owner</a></code> | <code>java.lang.String</code> | The owner of the repository. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource.property.productionBranch">productionBranch</a></code> | <code>java.lang.String</code> | The branch that the production environment deploys. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource.property.repositoryUrl">repositoryUrl</a></code> | <code>java.lang.String</code> | The URL of the repository. |

---

##### `owner`<sup>Optional</sup> <a name="owner" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource.property.owner"></a>

```java
public java.lang.String getOwner();
```

- *Type:* java.lang.String

The owner of the repository.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#owner | Amplifygen3App#owner}

---

##### `productionBranch`<sup>Optional</sup> <a name="productionBranch" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource.property.productionBranch"></a>

```java
public java.lang.String getProductionBranch();
```

- *Type:* java.lang.String

The branch that the production environment deploys.

CreateApp uses it only to set the branch patterns of the production and preview environments; the app does not keep it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#production_branch | Amplifygen3App#production_branch}

---

##### `repositoryUrl`<sup>Optional</sup> <a name="repositoryUrl" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource.property.repositoryUrl"></a>

```java
public java.lang.String getRepositoryUrl();
```

- *Type:* java.lang.String

The URL of the repository.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#repository_url | Amplifygen3App#repository_url}

---

### Amplifygen3AppTags <a name="Amplifygen3AppTags" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppTags;

Amplifygen3AppTags.builder()
//  .key(java.lang.String)
//  .value(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags.property.key">key</a></code> | <code>java.lang.String</code> | The tag key. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags.property.value">value</a></code> | <code>java.lang.String</code> | The tag value. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

The tag key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#key | Amplifygen3App#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

The tag value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#value | Amplifygen3App#value}

---

### Amplifygen3AppWeb <a name="Amplifygen3AppWeb" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppWeb;

Amplifygen3AppWeb.builder()
//  .buildConfig(Amplifygen3AppWebBuildConfig)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb.property.buildConfig">buildConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig">Amplifygen3AppWebBuildConfig</a></code> | How the app's frontend is built. |

---

##### `buildConfig`<sup>Optional</sup> <a name="buildConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb.property.buildConfig"></a>

```java
public Amplifygen3AppWebBuildConfig getBuildConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig">Amplifygen3AppWebBuildConfig</a>

How the app's frontend is built.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#build_config | Amplifygen3App#build_config}

---

### Amplifygen3AppWebBuildConfig <a name="Amplifygen3AppWebBuildConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppWebBuildConfig;

Amplifygen3AppWebBuildConfig.builder()
//  .buildCommand(java.lang.String)
//  .installCommand(java.lang.String)
//  .outputDirectory(java.lang.String)
//  .rootDirectory(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.property.buildCommand">buildCommand</a></code> | <code>java.lang.String</code> | The command that builds the app. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.property.installCommand">installCommand</a></code> | <code>java.lang.String</code> | The command that installs dependencies. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.property.outputDirectory">outputDirectory</a></code> | <code>java.lang.String</code> | The directory that the build writes its output to. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.property.rootDirectory">rootDirectory</a></code> | <code>java.lang.String</code> | The directory, relative to the repository root, that the build runs in. |

---

##### `buildCommand`<sup>Optional</sup> <a name="buildCommand" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.property.buildCommand"></a>

```java
public java.lang.String getBuildCommand();
```

- *Type:* java.lang.String

The command that builds the app.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#build_command | Amplifygen3App#build_command}

---

##### `installCommand`<sup>Optional</sup> <a name="installCommand" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.property.installCommand"></a>

```java
public java.lang.String getInstallCommand();
```

- *Type:* java.lang.String

The command that installs dependencies.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#install_command | Amplifygen3App#install_command}

---

##### `outputDirectory`<sup>Optional</sup> <a name="outputDirectory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.property.outputDirectory"></a>

```java
public java.lang.String getOutputDirectory();
```

- *Type:* java.lang.String

The directory that the build writes its output to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#output_directory | Amplifygen3App#output_directory}

---

##### `rootDirectory`<sup>Optional</sup> <a name="rootDirectory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.property.rootDirectory"></a>

```java
public java.lang.String getRootDirectory();
```

- *Type:* java.lang.String

The directory, relative to the repository root, that the build runs in.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#root_directory | Amplifygen3App#root_directory}

---

## Classes <a name="Classes" id="Classes"></a>

### Amplifygen3AppBackendOutputReference <a name="Amplifygen3AppBackendOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppBackendOutputReference;

new Amplifygen3AppBackendOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.resetMigrationsDirectory">resetMigrationsDirectory</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetMigrationsDirectory` <a name="resetMigrationsDirectory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.resetMigrationsDirectory"></a>

```java
public void resetMigrationsDirectory()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.migrationsDirectoryInput">migrationsDirectoryInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.migrationsDirectory">migrationsDirectory</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend">Amplifygen3AppBackend</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `migrationsDirectoryInput`<sup>Optional</sup> <a name="migrationsDirectoryInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.migrationsDirectoryInput"></a>

```java
public java.lang.String getMigrationsDirectoryInput();
```

- *Type:* java.lang.String

---

##### `migrationsDirectory`<sup>Required</sup> <a name="migrationsDirectory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.migrationsDirectory"></a>

```java
public java.lang.String getMigrationsDirectory();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3AppBackend getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend">Amplifygen3AppBackend</a>

---


### Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference <a name="Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference;

new Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.resetBackupRetentionDays">resetBackupRetentionDays</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.resetMaxBackendCapacityUnits">resetMaxBackendCapacityUnits</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetBackupRetentionDays` <a name="resetBackupRetentionDays" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.resetBackupRetentionDays"></a>

```java
public void resetBackupRetentionDays()
```

##### `resetMaxBackendCapacityUnits` <a name="resetMaxBackendCapacityUnits" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.resetMaxBackendCapacityUnits"></a>

```java
public void resetMaxBackendCapacityUnits()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.backupRetentionDaysInput">backupRetentionDaysInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnitsInput">maxBackendCapacityUnitsInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.backupRetentionDays">backupRetentionDays</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnits">maxBackendCapacityUnits</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase">Amplifygen3AppPreviewEnvironmentBackendDatabase</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `backupRetentionDaysInput`<sup>Optional</sup> <a name="backupRetentionDaysInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.backupRetentionDaysInput"></a>

```java
public java.lang.Number getBackupRetentionDaysInput();
```

- *Type:* java.lang.Number

---

##### `maxBackendCapacityUnitsInput`<sup>Optional</sup> <a name="maxBackendCapacityUnitsInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnitsInput"></a>

```java
public java.lang.Number getMaxBackendCapacityUnitsInput();
```

- *Type:* java.lang.Number

---

##### `backupRetentionDays`<sup>Required</sup> <a name="backupRetentionDays" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.backupRetentionDays"></a>

```java
public java.lang.Number getBackupRetentionDays();
```

- *Type:* java.lang.Number

---

##### `maxBackendCapacityUnits`<sup>Required</sup> <a name="maxBackendCapacityUnits" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnits"></a>

```java
public java.lang.Number getMaxBackendCapacityUnits();
```

- *Type:* java.lang.Number

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironmentBackendDatabase getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase">Amplifygen3AppPreviewEnvironmentBackendDatabase</a>

---


### Amplifygen3AppPreviewEnvironmentBackendOutputReference <a name="Amplifygen3AppPreviewEnvironmentBackendOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentBackendOutputReference;

new Amplifygen3AppPreviewEnvironmentBackendOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.putDatabase">putDatabase</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.putDatabaseLogConfig">putDatabaseLogConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.resetAuth">resetAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.resetDatabase">resetDatabase</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.resetDatabaseLogConfig">resetDatabaseLogConfig</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putDatabase` <a name="putDatabase" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.putDatabase"></a>

```java
public void putDatabase(Amplifygen3AppPreviewEnvironmentBackendDatabase value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.putDatabase.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase">Amplifygen3AppPreviewEnvironmentBackendDatabase</a>

---

##### `putDatabaseLogConfig` <a name="putDatabaseLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.putDatabaseLogConfig"></a>

```java
public void putDatabaseLogConfig(Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.putDatabaseLogConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig</a>

---

##### `resetAuth` <a name="resetAuth" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.resetAuth"></a>

```java
public void resetAuth()
```

##### `resetDatabase` <a name="resetDatabase" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.resetDatabase"></a>

```java
public void resetDatabase()
```

##### `resetDatabaseLogConfig` <a name="resetDatabaseLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.resetDatabaseLogConfig"></a>

```java
public void resetDatabaseLogConfig()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.database">database</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference">Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.databaseLogConfig">databaseLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.authInput">authInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.databaseInput">databaseInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase">Amplifygen3AppPreviewEnvironmentBackendDatabase</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.databaseLogConfigInput">databaseLogConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.auth">auth</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend">Amplifygen3AppPreviewEnvironmentBackend</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `database`<sup>Required</sup> <a name="database" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.database"></a>

```java
public Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference getDatabase();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference">Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference</a>

---

##### `databaseLogConfig`<sup>Required</sup> <a name="databaseLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.databaseLogConfig"></a>

```java
public Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference getDatabaseLogConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference</a>

---

##### `authInput`<sup>Optional</sup> <a name="authInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.authInput"></a>

```java
public java.lang.String getAuthInput();
```

- *Type:* java.lang.String

---

##### `databaseInput`<sup>Optional</sup> <a name="databaseInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.databaseInput"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironmentBackendDatabase getDatabaseInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase">Amplifygen3AppPreviewEnvironmentBackendDatabase</a>

---

##### `databaseLogConfigInput`<sup>Optional</sup> <a name="databaseLogConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.databaseLogConfigInput"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig getDatabaseLogConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig</a>

---

##### `auth`<sup>Required</sup> <a name="auth" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.auth"></a>

```java
public java.lang.String getAuth();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironmentBackend getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend">Amplifygen3AppPreviewEnvironmentBackend</a>

---


### Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList <a name="Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList;

new Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.get"></a>

```java
public Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.property.internalValue"></a>

```java
public IResolvable|java.util.List<Amplifygen3AppPreviewEnvironmentEnvironmentVariables> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a>>

---


### Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference <a name="Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference;

new Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetComment">resetComment</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetKey">resetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetScope">resetScope</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetType">resetType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetValue">resetValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetComment` <a name="resetComment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetComment"></a>

```java
public void resetComment()
```

##### `resetKey` <a name="resetKey" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetKey"></a>

```java
public void resetKey()
```

##### `resetScope` <a name="resetScope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetScope"></a>

```java
public void resetScope()
```

##### `resetType` <a name="resetType" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetType"></a>

```java
public void resetType()
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetValue"></a>

```java
public void resetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.commentInput">commentInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.keyInput">keyInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.scopeInput">scopeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.typeInput">typeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.valueInput">valueInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.comment">comment</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.key">key</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.scope">scope</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.type">type</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.value">value</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `commentInput`<sup>Optional</sup> <a name="commentInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.commentInput"></a>

```java
public java.lang.String getCommentInput();
```

- *Type:* java.lang.String

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.keyInput"></a>

```java
public java.lang.String getKeyInput();
```

- *Type:* java.lang.String

---

##### `scopeInput`<sup>Optional</sup> <a name="scopeInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.scopeInput"></a>

```java
public java.lang.String getScopeInput();
```

- *Type:* java.lang.String

---

##### `typeInput`<sup>Optional</sup> <a name="typeInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.typeInput"></a>

```java
public java.lang.String getTypeInput();
```

- *Type:* java.lang.String

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.valueInput"></a>

```java
public java.lang.String getValueInput();
```

- *Type:* java.lang.String

---

##### `comment`<sup>Required</sup> <a name="comment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.comment"></a>

```java
public java.lang.String getComment();
```

- *Type:* java.lang.String

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.scope"></a>

```java
public java.lang.String getScope();
```

- *Type:* java.lang.String

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.type"></a>

```java
public java.lang.String getType();
```

- *Type:* java.lang.String

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironmentEnvironmentVariables getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a>

---


### Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference;

new Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.putPresetConfig">putPresetConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.resetPresetConfig">resetPresetConfig</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putPresetConfig` <a name="putPresetConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.putPresetConfig"></a>

```java
public void putPresetConfig(Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.putPresetConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig</a>

---

##### `resetPresetConfig` <a name="resetPresetConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.resetPresetConfig"></a>

```java
public void resetPresetConfig()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.presetConfig">presetConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.presetConfigInput">presetConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `presetConfig`<sup>Required</sup> <a name="presetConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.presetConfig"></a>

```java
public Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference getPresetConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference</a>

---

##### `presetConfigInput`<sup>Optional</sup> <a name="presetConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.presetConfigInput"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig getPresetConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironmentGradualRolloutConfig getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfig</a>

---


### Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference;

new Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.resetPreset">resetPreset</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetPreset` <a name="resetPreset" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.resetPreset"></a>

```java
public void resetPreset()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.presetInput">presetInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.preset">preset</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `presetInput`<sup>Optional</sup> <a name="presetInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.presetInput"></a>

```java
public java.lang.String getPresetInput();
```

- *Type:* java.lang.String

---

##### `preset`<sup>Required</sup> <a name="preset" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.preset"></a>

```java
public java.lang.String getPreset();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig</a>

---


### Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference;

new Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.resetBuildNetworkConnectorArn">resetBuildNetworkConnectorArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.resetComputeNetworkConnectorArn">resetComputeNetworkConnectorArn</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetBuildNetworkConnectorArn` <a name="resetBuildNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.resetBuildNetworkConnectorArn"></a>

```java
public void resetBuildNetworkConnectorArn()
```

##### `resetComputeNetworkConnectorArn` <a name="resetComputeNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.resetComputeNetworkConnectorArn"></a>

```java
public void resetComputeNetworkConnectorArn()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArnInput">buildNetworkConnectorArnInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArnInput">computeNetworkConnectorArnInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArn">buildNetworkConnectorArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArn">computeNetworkConnectorArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig">Amplifygen3AppPreviewEnvironmentNetworkConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `buildNetworkConnectorArnInput`<sup>Optional</sup> <a name="buildNetworkConnectorArnInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArnInput"></a>

```java
public java.lang.String getBuildNetworkConnectorArnInput();
```

- *Type:* java.lang.String

---

##### `computeNetworkConnectorArnInput`<sup>Optional</sup> <a name="computeNetworkConnectorArnInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArnInput"></a>

```java
public java.lang.String getComputeNetworkConnectorArnInput();
```

- *Type:* java.lang.String

---

##### `buildNetworkConnectorArn`<sup>Required</sup> <a name="buildNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArn"></a>

```java
public java.lang.String getBuildNetworkConnectorArn();
```

- *Type:* java.lang.String

---

##### `computeNetworkConnectorArn`<sup>Required</sup> <a name="computeNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArn"></a>

```java
public java.lang.String getComputeNetworkConnectorArn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironmentNetworkConfig getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig">Amplifygen3AppPreviewEnvironmentNetworkConfig</a>

---


### Amplifygen3AppPreviewEnvironmentOutputReference <a name="Amplifygen3AppPreviewEnvironmentOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentOutputReference;

new Amplifygen3AppPreviewEnvironmentOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putBackend">putBackend</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putEnvironmentVariables">putEnvironmentVariables</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putGradualRolloutConfig">putGradualRolloutConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putNetworkConfig">putNetworkConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putSourceConfig">putSourceConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putWafLogConfigs">putWafLogConfigs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putWeb">putWeb</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetBackend">resetBackend</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetEnvironmentRolePermissionMode">resetEnvironmentRolePermissionMode</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetEnvironmentVariables">resetEnvironmentVariables</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetGradualRolloutConfig">resetGradualRolloutConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetNetworkConfig">resetNetworkConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetSourceConfig">resetSourceConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetWafLogConfigs">resetWafLogConfigs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetWeb">resetWeb</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putBackend` <a name="putBackend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putBackend"></a>

```java
public void putBackend(Amplifygen3AppPreviewEnvironmentBackend value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putBackend.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend">Amplifygen3AppPreviewEnvironmentBackend</a>

---

##### `putEnvironmentVariables` <a name="putEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putEnvironmentVariables"></a>

```java
public void putEnvironmentVariables(IResolvable|java.util.List<Amplifygen3AppPreviewEnvironmentEnvironmentVariables> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putEnvironmentVariables.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a>>

---

##### `putGradualRolloutConfig` <a name="putGradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putGradualRolloutConfig"></a>

```java
public void putGradualRolloutConfig(Amplifygen3AppPreviewEnvironmentGradualRolloutConfig value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putGradualRolloutConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfig</a>

---

##### `putNetworkConfig` <a name="putNetworkConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putNetworkConfig"></a>

```java
public void putNetworkConfig(Amplifygen3AppPreviewEnvironmentNetworkConfig value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putNetworkConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig">Amplifygen3AppPreviewEnvironmentNetworkConfig</a>

---

##### `putSourceConfig` <a name="putSourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putSourceConfig"></a>

```java
public void putSourceConfig(Amplifygen3AppPreviewEnvironmentSourceConfig value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putSourceConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig">Amplifygen3AppPreviewEnvironmentSourceConfig</a>

---

##### `putWafLogConfigs` <a name="putWafLogConfigs" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putWafLogConfigs"></a>

```java
public void putWafLogConfigs(IResolvable|java.util.List<Amplifygen3AppPreviewEnvironmentWafLogConfigs> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putWafLogConfigs.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a>>

---

##### `putWeb` <a name="putWeb" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putWeb"></a>

```java
public void putWeb(Amplifygen3AppPreviewEnvironmentWeb value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putWeb.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb">Amplifygen3AppPreviewEnvironmentWeb</a>

---

##### `resetBackend` <a name="resetBackend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetBackend"></a>

```java
public void resetBackend()
```

##### `resetEnvironmentRolePermissionMode` <a name="resetEnvironmentRolePermissionMode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetEnvironmentRolePermissionMode"></a>

```java
public void resetEnvironmentRolePermissionMode()
```

##### `resetEnvironmentVariables` <a name="resetEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetEnvironmentVariables"></a>

```java
public void resetEnvironmentVariables()
```

##### `resetGradualRolloutConfig` <a name="resetGradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetGradualRolloutConfig"></a>

```java
public void resetGradualRolloutConfig()
```

##### `resetNetworkConfig` <a name="resetNetworkConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetNetworkConfig"></a>

```java
public void resetNetworkConfig()
```

##### `resetSourceConfig` <a name="resetSourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetSourceConfig"></a>

```java
public void resetSourceConfig()
```

##### `resetWafLogConfigs` <a name="resetWafLogConfigs" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetWafLogConfigs"></a>

```java
public void resetWafLogConfigs()
```

##### `resetWeb` <a name="resetWeb" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetWeb"></a>

```java
public void resetWeb()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.backend">backend</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference">Amplifygen3AppPreviewEnvironmentBackendOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.createdAt">createdAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentArn">environmentArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentName">environmentName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentVariables">environmentVariables</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList">Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.gradualRolloutConfig">gradualRolloutConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.networkConfig">networkConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference">Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.sourceConfig">sourceConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference">Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.wafLogConfigs">wafLogConfigs</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList">Amplifygen3AppPreviewEnvironmentWafLogConfigsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.web">web</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference">Amplifygen3AppPreviewEnvironmentWebOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.backendInput">backendInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend">Amplifygen3AppPreviewEnvironmentBackend</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentRoleArnInput">environmentRoleArnInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentRolePermissionModeInput">environmentRolePermissionModeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentVariablesInput">environmentVariablesInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.gradualRolloutConfigInput">gradualRolloutConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.networkConfigInput">networkConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig">Amplifygen3AppPreviewEnvironmentNetworkConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.sourceConfigInput">sourceConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig">Amplifygen3AppPreviewEnvironmentSourceConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.wafLogConfigsInput">wafLogConfigsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.webInput">webInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb">Amplifygen3AppPreviewEnvironmentWeb</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentRoleArn">environmentRoleArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentRolePermissionMode">environmentRolePermissionMode</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment">Amplifygen3AppPreviewEnvironment</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `backend`<sup>Required</sup> <a name="backend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.backend"></a>

```java
public Amplifygen3AppPreviewEnvironmentBackendOutputReference getBackend();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference">Amplifygen3AppPreviewEnvironmentBackendOutputReference</a>

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.createdAt"></a>

```java
public java.lang.String getCreatedAt();
```

- *Type:* java.lang.String

---

##### `environmentArn`<sup>Required</sup> <a name="environmentArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentArn"></a>

```java
public java.lang.String getEnvironmentArn();
```

- *Type:* java.lang.String

---

##### `environmentName`<sup>Required</sup> <a name="environmentName" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentName"></a>

```java
public java.lang.String getEnvironmentName();
```

- *Type:* java.lang.String

---

##### `environmentVariables`<sup>Required</sup> <a name="environmentVariables" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentVariables"></a>

```java
public Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList getEnvironmentVariables();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList">Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList</a>

---

##### `gradualRolloutConfig`<sup>Required</sup> <a name="gradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.gradualRolloutConfig"></a>

```java
public Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference getGradualRolloutConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference</a>

---

##### `networkConfig`<sup>Required</sup> <a name="networkConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.networkConfig"></a>

```java
public Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference getNetworkConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference">Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference</a>

---

##### `sourceConfig`<sup>Required</sup> <a name="sourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.sourceConfig"></a>

```java
public Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference getSourceConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference">Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference</a>

---

##### `wafLogConfigs`<sup>Required</sup> <a name="wafLogConfigs" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.wafLogConfigs"></a>

```java
public Amplifygen3AppPreviewEnvironmentWafLogConfigsList getWafLogConfigs();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList">Amplifygen3AppPreviewEnvironmentWafLogConfigsList</a>

---

##### `web`<sup>Required</sup> <a name="web" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.web"></a>

```java
public Amplifygen3AppPreviewEnvironmentWebOutputReference getWeb();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference">Amplifygen3AppPreviewEnvironmentWebOutputReference</a>

---

##### `backendInput`<sup>Optional</sup> <a name="backendInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.backendInput"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironmentBackend getBackendInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend">Amplifygen3AppPreviewEnvironmentBackend</a>

---

##### `environmentRoleArnInput`<sup>Optional</sup> <a name="environmentRoleArnInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentRoleArnInput"></a>

```java
public java.lang.String getEnvironmentRoleArnInput();
```

- *Type:* java.lang.String

---

##### `environmentRolePermissionModeInput`<sup>Optional</sup> <a name="environmentRolePermissionModeInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentRolePermissionModeInput"></a>

```java
public java.lang.String getEnvironmentRolePermissionModeInput();
```

- *Type:* java.lang.String

---

##### `environmentVariablesInput`<sup>Optional</sup> <a name="environmentVariablesInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentVariablesInput"></a>

```java
public IResolvable|java.util.List<Amplifygen3AppPreviewEnvironmentEnvironmentVariables> getEnvironmentVariablesInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a>>

---

##### `gradualRolloutConfigInput`<sup>Optional</sup> <a name="gradualRolloutConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.gradualRolloutConfigInput"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironmentGradualRolloutConfig getGradualRolloutConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfig</a>

---

##### `networkConfigInput`<sup>Optional</sup> <a name="networkConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.networkConfigInput"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironmentNetworkConfig getNetworkConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig">Amplifygen3AppPreviewEnvironmentNetworkConfig</a>

---

##### `sourceConfigInput`<sup>Optional</sup> <a name="sourceConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.sourceConfigInput"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironmentSourceConfig getSourceConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig">Amplifygen3AppPreviewEnvironmentSourceConfig</a>

---

##### `wafLogConfigsInput`<sup>Optional</sup> <a name="wafLogConfigsInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.wafLogConfigsInput"></a>

```java
public IResolvable|java.util.List<Amplifygen3AppPreviewEnvironmentWafLogConfigs> getWafLogConfigsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a>>

---

##### `webInput`<sup>Optional</sup> <a name="webInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.webInput"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironmentWeb getWebInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb">Amplifygen3AppPreviewEnvironmentWeb</a>

---

##### `environmentRoleArn`<sup>Required</sup> <a name="environmentRoleArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentRoleArn"></a>

```java
public java.lang.String getEnvironmentRoleArn();
```

- *Type:* java.lang.String

---

##### `environmentRolePermissionMode`<sup>Required</sup> <a name="environmentRolePermissionMode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentRolePermissionMode"></a>

```java
public java.lang.String getEnvironmentRolePermissionMode();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironment getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment">Amplifygen3AppPreviewEnvironment</a>

---


### Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference <a name="Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference;

new Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.resetBranchMatchPatterns">resetBranchMatchPatterns</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.resetDeploymentTriggerEvents">resetDeploymentTriggerEvents</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetBranchMatchPatterns` <a name="resetBranchMatchPatterns" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.resetBranchMatchPatterns"></a>

```java
public void resetBranchMatchPatterns()
```

##### `resetDeploymentTriggerEvents` <a name="resetDeploymentTriggerEvents" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.resetDeploymentTriggerEvents"></a>

```java
public void resetDeploymentTriggerEvents()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatternsInput">branchMatchPatternsInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEventsInput">deploymentTriggerEventsInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatterns">branchMatchPatterns</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEvents">deploymentTriggerEvents</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource">Amplifygen3AppPreviewEnvironmentSourceConfigGitSource</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `branchMatchPatternsInput`<sup>Optional</sup> <a name="branchMatchPatternsInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatternsInput"></a>

```java
public java.util.List<java.lang.String> getBranchMatchPatternsInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `deploymentTriggerEventsInput`<sup>Optional</sup> <a name="deploymentTriggerEventsInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEventsInput"></a>

```java
public java.util.List<java.lang.String> getDeploymentTriggerEventsInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `branchMatchPatterns`<sup>Required</sup> <a name="branchMatchPatterns" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatterns"></a>

```java
public java.util.List<java.lang.String> getBranchMatchPatterns();
```

- *Type:* java.util.List<java.lang.String>

---

##### `deploymentTriggerEvents`<sup>Required</sup> <a name="deploymentTriggerEvents" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEvents"></a>

```java
public java.util.List<java.lang.String> getDeploymentTriggerEvents();
```

- *Type:* java.util.List<java.lang.String>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironmentSourceConfigGitSource getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource">Amplifygen3AppPreviewEnvironmentSourceConfigGitSource</a>

---


### Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference;

new Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.putGitSource">putGitSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.resetGitSource">resetGitSource</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putGitSource` <a name="putGitSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.putGitSource"></a>

```java
public void putGitSource(Amplifygen3AppPreviewEnvironmentSourceConfigGitSource value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.putGitSource.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource">Amplifygen3AppPreviewEnvironmentSourceConfigGitSource</a>

---

##### `resetGitSource` <a name="resetGitSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.resetGitSource"></a>

```java
public void resetGitSource()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.gitSource">gitSource</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference">Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.gitSourceInput">gitSourceInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource">Amplifygen3AppPreviewEnvironmentSourceConfigGitSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig">Amplifygen3AppPreviewEnvironmentSourceConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `gitSource`<sup>Required</sup> <a name="gitSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.gitSource"></a>

```java
public Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference getGitSource();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference">Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference</a>

---

##### `gitSourceInput`<sup>Optional</sup> <a name="gitSourceInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.gitSourceInput"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironmentSourceConfigGitSource getGitSourceInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource">Amplifygen3AppPreviewEnvironmentSourceConfigGitSource</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironmentSourceConfig getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig">Amplifygen3AppPreviewEnvironmentSourceConfig</a>

---


### Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference;

new Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetLogGroupArn">resetLogGroupArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetSamplingRate">resetSamplingRate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetScope">resetScope</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetStatus">resetStatus</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetLogGroupArn` <a name="resetLogGroupArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetLogGroupArn"></a>

```java
public void resetLogGroupArn()
```

##### `resetSamplingRate` <a name="resetSamplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetSamplingRate"></a>

```java
public void resetSamplingRate()
```

##### `resetScope` <a name="resetScope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetScope"></a>

```java
public void resetScope()
```

##### `resetStatus` <a name="resetStatus" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetStatus"></a>

```java
public void resetStatus()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArnInput">logGroupArnInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRateInput">samplingRateInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scopeInput">scopeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.statusInput">statusInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArn">logGroupArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRate">samplingRate</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scope">scope</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.status">status</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `logGroupArnInput`<sup>Optional</sup> <a name="logGroupArnInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArnInput"></a>

```java
public java.lang.String getLogGroupArnInput();
```

- *Type:* java.lang.String

---

##### `samplingRateInput`<sup>Optional</sup> <a name="samplingRateInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRateInput"></a>

```java
public java.lang.Number getSamplingRateInput();
```

- *Type:* java.lang.Number

---

##### `scopeInput`<sup>Optional</sup> <a name="scopeInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scopeInput"></a>

```java
public java.lang.String getScopeInput();
```

- *Type:* java.lang.String

---

##### `statusInput`<sup>Optional</sup> <a name="statusInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.statusInput"></a>

```java
public java.lang.String getStatusInput();
```

- *Type:* java.lang.String

---

##### `logGroupArn`<sup>Required</sup> <a name="logGroupArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```java
public java.lang.String getLogGroupArn();
```

- *Type:* java.lang.String

---

##### `samplingRate`<sup>Required</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```java
public java.lang.Number getSamplingRate();
```

- *Type:* java.lang.Number

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scope"></a>

```java
public java.lang.String getScope();
```

- *Type:* java.lang.String

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig</a>

---


### Amplifygen3AppPreviewEnvironmentWafLogConfigsList <a name="Amplifygen3AppPreviewEnvironmentWafLogConfigsList" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentWafLogConfigsList;

new Amplifygen3AppPreviewEnvironmentWafLogConfigsList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.get"></a>

```java
public Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.property.internalValue"></a>

```java
public IResolvable|java.util.List<Amplifygen3AppPreviewEnvironmentWafLogConfigs> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a>>

---


### Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference <a name="Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference;

new Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.putCloudwatchLogsConfig">putCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.putS3Config">putS3Config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.resetCloudwatchLogsConfig">resetCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.resetS3Config">resetS3Config</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putCloudwatchLogsConfig` <a name="putCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.putCloudwatchLogsConfig"></a>

```java
public void putCloudwatchLogsConfig(Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.putCloudwatchLogsConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig</a>

---

##### `putS3Config` <a name="putS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.putS3Config"></a>

```java
public void putS3Config(Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.putS3Config.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config</a>

---

##### `resetCloudwatchLogsConfig` <a name="resetCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.resetCloudwatchLogsConfig"></a>

```java
public void resetCloudwatchLogsConfig()
```

##### `resetS3Config` <a name="resetS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.resetS3Config"></a>

```java
public void resetS3Config()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfig">cloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.s3Config">s3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfigInput">cloudwatchLogsConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.s3ConfigInput">s3ConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `cloudwatchLogsConfig`<sup>Required</sup> <a name="cloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfig"></a>

```java
public Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference getCloudwatchLogsConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference</a>

---

##### `s3Config`<sup>Required</sup> <a name="s3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.s3Config"></a>

```java
public Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference getS3Config();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference</a>

---

##### `cloudwatchLogsConfigInput`<sup>Optional</sup> <a name="cloudwatchLogsConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfigInput"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig getCloudwatchLogsConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig</a>

---

##### `s3ConfigInput`<sup>Optional</sup> <a name="s3ConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.s3ConfigInput"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config getS3ConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironmentWafLogConfigs getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a>

---


### Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference;

new Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resetBucketArn">resetBucketArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resetSamplingRate">resetSamplingRate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resetScope">resetScope</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resetStatus">resetStatus</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetBucketArn` <a name="resetBucketArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resetBucketArn"></a>

```java
public void resetBucketArn()
```

##### `resetSamplingRate` <a name="resetSamplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resetSamplingRate"></a>

```java
public void resetSamplingRate()
```

##### `resetScope` <a name="resetScope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resetScope"></a>

```java
public void resetScope()
```

##### `resetStatus` <a name="resetStatus" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resetStatus"></a>

```java
public void resetStatus()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArnInput">bucketArnInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRateInput">samplingRateInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.scopeInput">scopeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.statusInput">statusInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArn">bucketArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRate">samplingRate</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.scope">scope</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.status">status</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `bucketArnInput`<sup>Optional</sup> <a name="bucketArnInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArnInput"></a>

```java
public java.lang.String getBucketArnInput();
```

- *Type:* java.lang.String

---

##### `samplingRateInput`<sup>Optional</sup> <a name="samplingRateInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRateInput"></a>

```java
public java.lang.Number getSamplingRateInput();
```

- *Type:* java.lang.Number

---

##### `scopeInput`<sup>Optional</sup> <a name="scopeInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.scopeInput"></a>

```java
public java.lang.String getScopeInput();
```

- *Type:* java.lang.String

---

##### `statusInput`<sup>Optional</sup> <a name="statusInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.statusInput"></a>

```java
public java.lang.String getStatusInput();
```

- *Type:* java.lang.String

---

##### `bucketArn`<sup>Required</sup> <a name="bucketArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArn"></a>

```java
public java.lang.String getBucketArn();
```

- *Type:* java.lang.String

---

##### `samplingRate`<sup>Required</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRate"></a>

```java
public java.lang.Number getSamplingRate();
```

- *Type:* java.lang.Number

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.scope"></a>

```java
public java.lang.String getScope();
```

- *Type:* java.lang.String

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config</a>

---


### Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference;

new Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resetSamplingRate">resetSamplingRate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resetStatus">resetStatus</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetSamplingRate` <a name="resetSamplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resetSamplingRate"></a>

```java
public void resetSamplingRate()
```

##### `resetStatus` <a name="resetStatus" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resetStatus"></a>

```java
public void resetStatus()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn">logGroupArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRateInput">samplingRateInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.statusInput">statusInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate">samplingRate</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.status">status</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `logGroupArn`<sup>Required</sup> <a name="logGroupArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```java
public java.lang.String getLogGroupArn();
```

- *Type:* java.lang.String

---

##### `samplingRateInput`<sup>Optional</sup> <a name="samplingRateInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRateInput"></a>

```java
public java.lang.Number getSamplingRateInput();
```

- *Type:* java.lang.Number

---

##### `statusInput`<sup>Optional</sup> <a name="statusInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.statusInput"></a>

```java
public java.lang.String getStatusInput();
```

- *Type:* java.lang.String

---

##### `samplingRate`<sup>Required</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```java
public java.lang.Number getSamplingRate();
```

- *Type:* java.lang.Number

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

---


### Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference;

new Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.putCloudwatchLogsConfig">putCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.putS3Config">putS3Config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.resetCloudwatchLogsConfig">resetCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.resetS3Config">resetS3Config</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putCloudwatchLogsConfig` <a name="putCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.putCloudwatchLogsConfig"></a>

```java
public void putCloudwatchLogsConfig(Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.putCloudwatchLogsConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

---

##### `putS3Config` <a name="putS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.putS3Config"></a>

```java
public void putS3Config(Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.putS3Config.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config</a>

---

##### `resetCloudwatchLogsConfig` <a name="resetCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.resetCloudwatchLogsConfig"></a>

```java
public void resetCloudwatchLogsConfig()
```

##### `resetS3Config` <a name="resetS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.resetS3Config"></a>

```java
public void resetS3Config()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfig">cloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.s3Config">s3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfigInput">cloudwatchLogsConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.s3ConfigInput">s3ConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `cloudwatchLogsConfig`<sup>Required</sup> <a name="cloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfig"></a>

```java
public Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference getCloudwatchLogsConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference</a>

---

##### `s3Config`<sup>Required</sup> <a name="s3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.s3Config"></a>

```java
public Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference getS3Config();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference</a>

---

##### `cloudwatchLogsConfigInput`<sup>Optional</sup> <a name="cloudwatchLogsConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfigInput"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig getCloudwatchLogsConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

---

##### `s3ConfigInput`<sup>Optional</sup> <a name="s3ConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.s3ConfigInput"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config getS3ConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironmentWebAccessLogConfig getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfig</a>

---


### Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference;

new Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resetBucketArn">resetBucketArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resetSamplingRate">resetSamplingRate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resetStatus">resetStatus</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetBucketArn` <a name="resetBucketArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resetBucketArn"></a>

```java
public void resetBucketArn()
```

##### `resetSamplingRate` <a name="resetSamplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resetSamplingRate"></a>

```java
public void resetSamplingRate()
```

##### `resetStatus` <a name="resetStatus" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resetStatus"></a>

```java
public void resetStatus()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArnInput">bucketArnInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRateInput">samplingRateInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.statusInput">statusInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArn">bucketArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRate">samplingRate</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.status">status</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `bucketArnInput`<sup>Optional</sup> <a name="bucketArnInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArnInput"></a>

```java
public java.lang.String getBucketArnInput();
```

- *Type:* java.lang.String

---

##### `samplingRateInput`<sup>Optional</sup> <a name="samplingRateInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRateInput"></a>

```java
public java.lang.Number getSamplingRateInput();
```

- *Type:* java.lang.Number

---

##### `statusInput`<sup>Optional</sup> <a name="statusInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.statusInput"></a>

```java
public java.lang.String getStatusInput();
```

- *Type:* java.lang.String

---

##### `bucketArn`<sup>Required</sup> <a name="bucketArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArn"></a>

```java
public java.lang.String getBucketArn();
```

- *Type:* java.lang.String

---

##### `samplingRate`<sup>Required</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRate"></a>

```java
public java.lang.Number getSamplingRate();
```

- *Type:* java.lang.Number

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config</a>

---


### Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference;

new Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.resetRoutingMode">resetRoutingMode</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetRoutingMode` <a name="resetRoutingMode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.resetRoutingMode"></a>

```java
public void resetRoutingMode()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.routingModeInput">routingModeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.routingMode">routingMode</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `routingModeInput`<sup>Optional</sup> <a name="routingModeInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.routingModeInput"></a>

```java
public java.lang.String getRoutingModeInput();
```

- *Type:* java.lang.String

---

##### `routingMode`<sup>Required</sup> <a name="routingMode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.routingMode"></a>

```java
public java.lang.String getRoutingMode();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig</a>

---


### Amplifygen3AppPreviewEnvironmentWebOutputReference <a name="Amplifygen3AppPreviewEnvironmentWebOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentWebOutputReference;

new Amplifygen3AppPreviewEnvironmentWebOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putAccessLogConfig">putAccessLogConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putEnvironmentAliasConfig">putEnvironmentAliasConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putSkewProtectionConfig">putSkewProtectionConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.resetAccessLogConfig">resetAccessLogConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.resetEnvironmentAliasConfig">resetEnvironmentAliasConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.resetSkewProtectionConfig">resetSkewProtectionConfig</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putAccessLogConfig` <a name="putAccessLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putAccessLogConfig"></a>

```java
public void putAccessLogConfig(Amplifygen3AppPreviewEnvironmentWebAccessLogConfig value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putAccessLogConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfig</a>

---

##### `putEnvironmentAliasConfig` <a name="putEnvironmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putEnvironmentAliasConfig"></a>

```java
public void putEnvironmentAliasConfig(Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putEnvironmentAliasConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig</a>

---

##### `putSkewProtectionConfig` <a name="putSkewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putSkewProtectionConfig"></a>

```java
public void putSkewProtectionConfig(Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putSkewProtectionConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig</a>

---

##### `resetAccessLogConfig` <a name="resetAccessLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.resetAccessLogConfig"></a>

```java
public void resetAccessLogConfig()
```

##### `resetEnvironmentAliasConfig` <a name="resetEnvironmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.resetEnvironmentAliasConfig"></a>

```java
public void resetEnvironmentAliasConfig()
```

##### `resetSkewProtectionConfig` <a name="resetSkewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.resetSkewProtectionConfig"></a>

```java
public void resetSkewProtectionConfig()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.accessLogConfig">accessLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.environmentAliasConfig">environmentAliasConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.skewProtectionConfig">skewProtectionConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.accessLogConfigInput">accessLogConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.environmentAliasConfigInput">environmentAliasConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.skewProtectionConfigInput">skewProtectionConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb">Amplifygen3AppPreviewEnvironmentWeb</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `accessLogConfig`<sup>Required</sup> <a name="accessLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.accessLogConfig"></a>

```java
public Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference getAccessLogConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference</a>

---

##### `environmentAliasConfig`<sup>Required</sup> <a name="environmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.environmentAliasConfig"></a>

```java
public Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference getEnvironmentAliasConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference</a>

---

##### `skewProtectionConfig`<sup>Required</sup> <a name="skewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.skewProtectionConfig"></a>

```java
public Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference getSkewProtectionConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference</a>

---

##### `accessLogConfigInput`<sup>Optional</sup> <a name="accessLogConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.accessLogConfigInput"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironmentWebAccessLogConfig getAccessLogConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfig</a>

---

##### `environmentAliasConfigInput`<sup>Optional</sup> <a name="environmentAliasConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.environmentAliasConfigInput"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig getEnvironmentAliasConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig</a>

---

##### `skewProtectionConfigInput`<sup>Optional</sup> <a name="skewProtectionConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.skewProtectionConfigInput"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig getSkewProtectionConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironmentWeb getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb">Amplifygen3AppPreviewEnvironmentWeb</a>

---


### Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference;

new Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.resetCookieMaxAgeSeconds">resetCookieMaxAgeSeconds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.resetStatus">resetStatus</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetCookieMaxAgeSeconds` <a name="resetCookieMaxAgeSeconds" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.resetCookieMaxAgeSeconds"></a>

```java
public void resetCookieMaxAgeSeconds()
```

##### `resetStatus` <a name="resetStatus" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.resetStatus"></a>

```java
public void resetStatus()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSecondsInput">cookieMaxAgeSecondsInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.statusInput">statusInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSeconds">cookieMaxAgeSeconds</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.status">status</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `cookieMaxAgeSecondsInput`<sup>Optional</sup> <a name="cookieMaxAgeSecondsInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSecondsInput"></a>

```java
public java.lang.Number getCookieMaxAgeSecondsInput();
```

- *Type:* java.lang.Number

---

##### `statusInput`<sup>Optional</sup> <a name="statusInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.statusInput"></a>

```java
public java.lang.String getStatusInput();
```

- *Type:* java.lang.String

---

##### `cookieMaxAgeSeconds`<sup>Required</sup> <a name="cookieMaxAgeSeconds" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSeconds"></a>

```java
public java.lang.Number getCookieMaxAgeSeconds();
```

- *Type:* java.lang.Number

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig</a>

---


### Amplifygen3AppSourceConfigGitHubSourceOutputReference <a name="Amplifygen3AppSourceConfigGitHubSourceOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppSourceConfigGitHubSourceOutputReference;

new Amplifygen3AppSourceConfigGitHubSourceOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.resetProductionBranch">resetProductionBranch</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.resetRepositoryUrl">resetRepositoryUrl</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetProductionBranch` <a name="resetProductionBranch" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.resetProductionBranch"></a>

```java
public void resetProductionBranch()
```

##### `resetRepositoryUrl` <a name="resetRepositoryUrl" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.resetRepositoryUrl"></a>

```java
public void resetRepositoryUrl()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.productionBranchInput">productionBranchInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.repositoryUrlInput">repositoryUrlInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.productionBranch">productionBranch</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.repositoryUrl">repositoryUrl</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource">Amplifygen3AppSourceConfigGitHubSource</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `productionBranchInput`<sup>Optional</sup> <a name="productionBranchInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.productionBranchInput"></a>

```java
public java.lang.String getProductionBranchInput();
```

- *Type:* java.lang.String

---

##### `repositoryUrlInput`<sup>Optional</sup> <a name="repositoryUrlInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.repositoryUrlInput"></a>

```java
public java.lang.String getRepositoryUrlInput();
```

- *Type:* java.lang.String

---

##### `productionBranch`<sup>Required</sup> <a name="productionBranch" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.productionBranch"></a>

```java
public java.lang.String getProductionBranch();
```

- *Type:* java.lang.String

---

##### `repositoryUrl`<sup>Required</sup> <a name="repositoryUrl" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.repositoryUrl"></a>

```java
public java.lang.String getRepositoryUrl();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3AppSourceConfigGitHubSource getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource">Amplifygen3AppSourceConfigGitHubSource</a>

---


### Amplifygen3AppSourceConfigGitLabSourceOutputReference <a name="Amplifygen3AppSourceConfigGitLabSourceOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppSourceConfigGitLabSourceOutputReference;

new Amplifygen3AppSourceConfigGitLabSourceOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.resetOwner">resetOwner</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.resetProductionBranch">resetProductionBranch</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.resetRepositoryUrl">resetRepositoryUrl</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetOwner` <a name="resetOwner" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.resetOwner"></a>

```java
public void resetOwner()
```

##### `resetProductionBranch` <a name="resetProductionBranch" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.resetProductionBranch"></a>

```java
public void resetProductionBranch()
```

##### `resetRepositoryUrl` <a name="resetRepositoryUrl" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.resetRepositoryUrl"></a>

```java
public void resetRepositoryUrl()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.ownerInput">ownerInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.productionBranchInput">productionBranchInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.repositoryUrlInput">repositoryUrlInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.owner">owner</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.productionBranch">productionBranch</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.repositoryUrl">repositoryUrl</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource">Amplifygen3AppSourceConfigGitLabSource</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `ownerInput`<sup>Optional</sup> <a name="ownerInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.ownerInput"></a>

```java
public java.lang.String getOwnerInput();
```

- *Type:* java.lang.String

---

##### `productionBranchInput`<sup>Optional</sup> <a name="productionBranchInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.productionBranchInput"></a>

```java
public java.lang.String getProductionBranchInput();
```

- *Type:* java.lang.String

---

##### `repositoryUrlInput`<sup>Optional</sup> <a name="repositoryUrlInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.repositoryUrlInput"></a>

```java
public java.lang.String getRepositoryUrlInput();
```

- *Type:* java.lang.String

---

##### `owner`<sup>Required</sup> <a name="owner" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.owner"></a>

```java
public java.lang.String getOwner();
```

- *Type:* java.lang.String

---

##### `productionBranch`<sup>Required</sup> <a name="productionBranch" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.productionBranch"></a>

```java
public java.lang.String getProductionBranch();
```

- *Type:* java.lang.String

---

##### `repositoryUrl`<sup>Required</sup> <a name="repositoryUrl" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.repositoryUrl"></a>

```java
public java.lang.String getRepositoryUrl();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3AppSourceConfigGitLabSource getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource">Amplifygen3AppSourceConfigGitLabSource</a>

---


### Amplifygen3AppSourceConfigOutputReference <a name="Amplifygen3AppSourceConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppSourceConfigOutputReference;

new Amplifygen3AppSourceConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.putGitHubSource">putGitHubSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.putGitLabSource">putGitLabSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.resetGitHubSource">resetGitHubSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.resetGitLabSource">resetGitLabSource</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putGitHubSource` <a name="putGitHubSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.putGitHubSource"></a>

```java
public void putGitHubSource(Amplifygen3AppSourceConfigGitHubSource value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.putGitHubSource.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource">Amplifygen3AppSourceConfigGitHubSource</a>

---

##### `putGitLabSource` <a name="putGitLabSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.putGitLabSource"></a>

```java
public void putGitLabSource(Amplifygen3AppSourceConfigGitLabSource value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.putGitLabSource.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource">Amplifygen3AppSourceConfigGitLabSource</a>

---

##### `resetGitHubSource` <a name="resetGitHubSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.resetGitHubSource"></a>

```java
public void resetGitHubSource()
```

##### `resetGitLabSource` <a name="resetGitLabSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.resetGitLabSource"></a>

```java
public void resetGitLabSource()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.gitHubSource">gitHubSource</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference">Amplifygen3AppSourceConfigGitHubSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.gitLabSource">gitLabSource</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference">Amplifygen3AppSourceConfigGitLabSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.gitHubSourceInput">gitHubSourceInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource">Amplifygen3AppSourceConfigGitHubSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.gitLabSourceInput">gitLabSourceInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource">Amplifygen3AppSourceConfigGitLabSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig">Amplifygen3AppSourceConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `gitHubSource`<sup>Required</sup> <a name="gitHubSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.gitHubSource"></a>

```java
public Amplifygen3AppSourceConfigGitHubSourceOutputReference getGitHubSource();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference">Amplifygen3AppSourceConfigGitHubSourceOutputReference</a>

---

##### `gitLabSource`<sup>Required</sup> <a name="gitLabSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.gitLabSource"></a>

```java
public Amplifygen3AppSourceConfigGitLabSourceOutputReference getGitLabSource();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference">Amplifygen3AppSourceConfigGitLabSourceOutputReference</a>

---

##### `gitHubSourceInput`<sup>Optional</sup> <a name="gitHubSourceInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.gitHubSourceInput"></a>

```java
public IResolvable|Amplifygen3AppSourceConfigGitHubSource getGitHubSourceInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource">Amplifygen3AppSourceConfigGitHubSource</a>

---

##### `gitLabSourceInput`<sup>Optional</sup> <a name="gitLabSourceInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.gitLabSourceInput"></a>

```java
public IResolvable|Amplifygen3AppSourceConfigGitLabSource getGitLabSourceInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource">Amplifygen3AppSourceConfigGitLabSource</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3AppSourceConfig getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig">Amplifygen3AppSourceConfig</a>

---


### Amplifygen3AppTagsList <a name="Amplifygen3AppTagsList" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppTagsList;

new Amplifygen3AppTagsList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.get"></a>

```java
public Amplifygen3AppTagsOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.property.internalValue"></a>

```java
public IResolvable|java.util.List<Amplifygen3AppTags> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>>

---


### Amplifygen3AppTagsOutputReference <a name="Amplifygen3AppTagsOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppTagsOutputReference;

new Amplifygen3AppTagsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.resetKey">resetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.resetValue">resetValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetKey` <a name="resetKey" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.resetKey"></a>

```java
public void resetKey()
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.resetValue"></a>

```java
public void resetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.keyInput">keyInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.valueInput">valueInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.key">key</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.value">value</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.keyInput"></a>

```java
public java.lang.String getKeyInput();
```

- *Type:* java.lang.String

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.valueInput"></a>

```java
public java.lang.String getValueInput();
```

- *Type:* java.lang.String

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3AppTags getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>

---


### Amplifygen3AppWebBuildConfigOutputReference <a name="Amplifygen3AppWebBuildConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppWebBuildConfigOutputReference;

new Amplifygen3AppWebBuildConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resetBuildCommand">resetBuildCommand</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resetInstallCommand">resetInstallCommand</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resetOutputDirectory">resetOutputDirectory</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resetRootDirectory">resetRootDirectory</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetBuildCommand` <a name="resetBuildCommand" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resetBuildCommand"></a>

```java
public void resetBuildCommand()
```

##### `resetInstallCommand` <a name="resetInstallCommand" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resetInstallCommand"></a>

```java
public void resetInstallCommand()
```

##### `resetOutputDirectory` <a name="resetOutputDirectory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resetOutputDirectory"></a>

```java
public void resetOutputDirectory()
```

##### `resetRootDirectory` <a name="resetRootDirectory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resetRootDirectory"></a>

```java
public void resetRootDirectory()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.buildCommandInput">buildCommandInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.installCommandInput">installCommandInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.outputDirectoryInput">outputDirectoryInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.rootDirectoryInput">rootDirectoryInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.buildCommand">buildCommand</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.installCommand">installCommand</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.outputDirectory">outputDirectory</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.rootDirectory">rootDirectory</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig">Amplifygen3AppWebBuildConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `buildCommandInput`<sup>Optional</sup> <a name="buildCommandInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.buildCommandInput"></a>

```java
public java.lang.String getBuildCommandInput();
```

- *Type:* java.lang.String

---

##### `installCommandInput`<sup>Optional</sup> <a name="installCommandInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.installCommandInput"></a>

```java
public java.lang.String getInstallCommandInput();
```

- *Type:* java.lang.String

---

##### `outputDirectoryInput`<sup>Optional</sup> <a name="outputDirectoryInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.outputDirectoryInput"></a>

```java
public java.lang.String getOutputDirectoryInput();
```

- *Type:* java.lang.String

---

##### `rootDirectoryInput`<sup>Optional</sup> <a name="rootDirectoryInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.rootDirectoryInput"></a>

```java
public java.lang.String getRootDirectoryInput();
```

- *Type:* java.lang.String

---

##### `buildCommand`<sup>Required</sup> <a name="buildCommand" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.buildCommand"></a>

```java
public java.lang.String getBuildCommand();
```

- *Type:* java.lang.String

---

##### `installCommand`<sup>Required</sup> <a name="installCommand" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.installCommand"></a>

```java
public java.lang.String getInstallCommand();
```

- *Type:* java.lang.String

---

##### `outputDirectory`<sup>Required</sup> <a name="outputDirectory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.outputDirectory"></a>

```java
public java.lang.String getOutputDirectory();
```

- *Type:* java.lang.String

---

##### `rootDirectory`<sup>Required</sup> <a name="rootDirectory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.rootDirectory"></a>

```java
public java.lang.String getRootDirectory();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3AppWebBuildConfig getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig">Amplifygen3AppWebBuildConfig</a>

---


### Amplifygen3AppWebOutputReference <a name="Amplifygen3AppWebOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.Initializer"></a>

```java
import io.cdktn.providers.awscc.amplifygen3_app.Amplifygen3AppWebOutputReference;

new Amplifygen3AppWebOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.putBuildConfig">putBuildConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.resetBuildConfig">resetBuildConfig</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putBuildConfig` <a name="putBuildConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.putBuildConfig"></a>

```java
public void putBuildConfig(Amplifygen3AppWebBuildConfig value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.putBuildConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig">Amplifygen3AppWebBuildConfig</a>

---

##### `resetBuildConfig` <a name="resetBuildConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.resetBuildConfig"></a>

```java
public void resetBuildConfig()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.buildConfig">buildConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference">Amplifygen3AppWebBuildConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.buildConfigInput">buildConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig">Amplifygen3AppWebBuildConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb">Amplifygen3AppWeb</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `buildConfig`<sup>Required</sup> <a name="buildConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.buildConfig"></a>

```java
public Amplifygen3AppWebBuildConfigOutputReference getBuildConfig();
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference">Amplifygen3AppWebBuildConfigOutputReference</a>

---

##### `buildConfigInput`<sup>Optional</sup> <a name="buildConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.buildConfigInput"></a>

```java
public IResolvable|Amplifygen3AppWebBuildConfig getBuildConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig">Amplifygen3AppWebBuildConfig</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.internalValue"></a>

```java
public IResolvable|Amplifygen3AppWeb getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb">Amplifygen3AppWeb</a>

---



