# `amplifygen3App` Submodule <a name="`amplifygen3App` Submodule" id="@cdktn/provider-awscc.amplifygen3App"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### Amplifygen3App <a name="Amplifygen3App" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app | awscc_amplifygen3_app}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

new amplifygen3App.Amplifygen3App(scope: Construct, id: string, config: Amplifygen3AppConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig">Amplifygen3AppConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig">Amplifygen3AppConfig</a>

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

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putBackend` <a name="putBackend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putBackend"></a>

```typescript
public putBackend(value: Amplifygen3AppBackend): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putBackend.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend">Amplifygen3AppBackend</a>

---

##### `putPreviewEnvironment` <a name="putPreviewEnvironment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putPreviewEnvironment"></a>

```typescript
public putPreviewEnvironment(value: Amplifygen3AppPreviewEnvironment): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putPreviewEnvironment.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment">Amplifygen3AppPreviewEnvironment</a>

---

##### `putProductionEnvironment` <a name="putProductionEnvironment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putProductionEnvironment"></a>

```typescript
public putProductionEnvironment(value: Amplifygen3AppProductionEnvironment): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putProductionEnvironment.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment">Amplifygen3AppProductionEnvironment</a>

---

##### `putSourceConfig` <a name="putSourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putSourceConfig"></a>

```typescript
public putSourceConfig(value: Amplifygen3AppSourceConfig): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putSourceConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig">Amplifygen3AppSourceConfig</a>

---

##### `putTags` <a name="putTags" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putTags"></a>

```typescript
public putTags(value: IResolvable | Amplifygen3AppTags[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putTags.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>[]

---

##### `putWeb` <a name="putWeb" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putWeb"></a>

```typescript
public putWeb(value: Amplifygen3AppWeb): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.putWeb.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb">Amplifygen3AppWeb</a>

---

##### `resetBackend` <a name="resetBackend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetBackend"></a>

```typescript
public resetBackend(): void
```

##### `resetSourceConfig` <a name="resetSourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetSourceConfig"></a>

```typescript
public resetSourceConfig(): void
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetTags"></a>

```typescript
public resetTags(): void
```

##### `resetWeb` <a name="resetWeb" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.resetWeb"></a>

```typescript
public resetWeb(): void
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

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

amplifygen3App.Amplifygen3App.isConstruct(x: any)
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

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.isTerraformElement"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

amplifygen3App.Amplifygen3App.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.isTerraformResource"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

amplifygen3App.Amplifygen3App.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.generateConfigForImport"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

amplifygen3App.Amplifygen3App.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a Amplifygen3App resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the Amplifygen3App to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing Amplifygen3App that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the Amplifygen3App to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.appArn">appArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.backend">backend</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference">Amplifygen3AppBackendOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.createdAt">createdAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.previewEnvironment">previewEnvironment</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference">Amplifygen3AppPreviewEnvironmentOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.productionEnvironment">productionEnvironment</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference">Amplifygen3AppPreviewEnvironmentOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.sourceConfig">sourceConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference">Amplifygen3AppSourceConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList">Amplifygen3AppTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.web">web</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference">Amplifygen3AppWebOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.appNameInput">appNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.backendInput">backendInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend">Amplifygen3AppBackend</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.previewEnvironmentInput">previewEnvironmentInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment">Amplifygen3AppPreviewEnvironment</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.productionEnvironmentInput">productionEnvironmentInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment">Amplifygen3AppProductionEnvironment</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.sourceConfigInput">sourceConfigInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig">Amplifygen3AppSourceConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.tagsInput">tagsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.webInput">webInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb">Amplifygen3AppWeb</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.appName">appName</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `appArn`<sup>Required</sup> <a name="appArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.appArn"></a>

```typescript
public readonly appArn: string;
```

- *Type:* string

---

##### `backend`<sup>Required</sup> <a name="backend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.backend"></a>

```typescript
public readonly backend: Amplifygen3AppBackendOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference">Amplifygen3AppBackendOutputReference</a>

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.createdAt"></a>

```typescript
public readonly createdAt: string;
```

- *Type:* string

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `previewEnvironment`<sup>Required</sup> <a name="previewEnvironment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.previewEnvironment"></a>

```typescript
public readonly previewEnvironment: Amplifygen3AppPreviewEnvironmentOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference">Amplifygen3AppPreviewEnvironmentOutputReference</a>

---

##### `productionEnvironment`<sup>Required</sup> <a name="productionEnvironment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.productionEnvironment"></a>

```typescript
public readonly productionEnvironment: Amplifygen3AppPreviewEnvironmentOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference">Amplifygen3AppPreviewEnvironmentOutputReference</a>

---

##### `sourceConfig`<sup>Required</sup> <a name="sourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.sourceConfig"></a>

```typescript
public readonly sourceConfig: Amplifygen3AppSourceConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference">Amplifygen3AppSourceConfigOutputReference</a>

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.tags"></a>

```typescript
public readonly tags: Amplifygen3AppTagsList;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList">Amplifygen3AppTagsList</a>

---

##### `web`<sup>Required</sup> <a name="web" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.web"></a>

```typescript
public readonly web: Amplifygen3AppWebOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference">Amplifygen3AppWebOutputReference</a>

---

##### `appNameInput`<sup>Optional</sup> <a name="appNameInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.appNameInput"></a>

```typescript
public readonly appNameInput: string;
```

- *Type:* string

---

##### `backendInput`<sup>Optional</sup> <a name="backendInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.backendInput"></a>

```typescript
public readonly backendInput: IResolvable | Amplifygen3AppBackend;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend">Amplifygen3AppBackend</a>

---

##### `previewEnvironmentInput`<sup>Optional</sup> <a name="previewEnvironmentInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.previewEnvironmentInput"></a>

```typescript
public readonly previewEnvironmentInput: IResolvable | Amplifygen3AppPreviewEnvironment;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment">Amplifygen3AppPreviewEnvironment</a>

---

##### `productionEnvironmentInput`<sup>Optional</sup> <a name="productionEnvironmentInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.productionEnvironmentInput"></a>

```typescript
public readonly productionEnvironmentInput: IResolvable | Amplifygen3AppProductionEnvironment;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment">Amplifygen3AppProductionEnvironment</a>

---

##### `sourceConfigInput`<sup>Optional</sup> <a name="sourceConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.sourceConfigInput"></a>

```typescript
public readonly sourceConfigInput: IResolvable | Amplifygen3AppSourceConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig">Amplifygen3AppSourceConfig</a>

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.tagsInput"></a>

```typescript
public readonly tagsInput: IResolvable | Amplifygen3AppTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>[]

---

##### `webInput`<sup>Optional</sup> <a name="webInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.webInput"></a>

```typescript
public readonly webInput: IResolvable | Amplifygen3AppWeb;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb">Amplifygen3AppWeb</a>

---

##### `appName`<sup>Required</sup> <a name="appName" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.appName"></a>

```typescript
public readonly appName: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3App.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### Amplifygen3AppBackend <a name="Amplifygen3AppBackend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppBackend: amplifygen3App.Amplifygen3AppBackend = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend.property.migrationsDirectory">migrationsDirectory</a></code> | <code>string</code> | Where the migration files are, as a path from the root of the source. |

---

##### `migrationsDirectory`<sup>Optional</sup> <a name="migrationsDirectory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend.property.migrationsDirectory"></a>

```typescript
public readonly migrationsDirectory: string;
```

- *Type:* string

Where the migration files are, as a path from the root of the source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#migrations_directory | Amplifygen3App#migrations_directory}

---

### Amplifygen3AppConfig <a name="Amplifygen3AppConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppConfig: amplifygen3App.Amplifygen3AppConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.appName">appName</a></code> | <code>string</code> | The name of the app. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.previewEnvironment">previewEnvironment</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment">Amplifygen3AppPreviewEnvironment</a></code> | Configuration of the app's preview environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.productionEnvironment">productionEnvironment</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment">Amplifygen3AppProductionEnvironment</a></code> | Configuration of the app's production environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.backend">backend</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend">Amplifygen3AppBackend</a></code> | The app's backend. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.sourceConfig">sourceConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig">Amplifygen3AppSourceConfig</a></code> | The Git repository the app builds from. Specify exactly one source. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.tags">tags</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>[]</code> | Tags to apply to the resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.web">web</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb">Amplifygen3AppWeb</a></code> | Web hosting settings for the app. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `appName`<sup>Required</sup> <a name="appName" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.appName"></a>

```typescript
public readonly appName: string;
```

- *Type:* string

The name of the app.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#app_name | Amplifygen3App#app_name}

---

##### `previewEnvironment`<sup>Required</sup> <a name="previewEnvironment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.previewEnvironment"></a>

```typescript
public readonly previewEnvironment: Amplifygen3AppPreviewEnvironment;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment">Amplifygen3AppPreviewEnvironment</a>

Configuration of the app's preview environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#preview_environment | Amplifygen3App#preview_environment}

---

##### `productionEnvironment`<sup>Required</sup> <a name="productionEnvironment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.productionEnvironment"></a>

```typescript
public readonly productionEnvironment: Amplifygen3AppProductionEnvironment;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment">Amplifygen3AppProductionEnvironment</a>

Configuration of the app's production environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#production_environment | Amplifygen3App#production_environment}

---

##### `backend`<sup>Optional</sup> <a name="backend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.backend"></a>

```typescript
public readonly backend: Amplifygen3AppBackend;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend">Amplifygen3AppBackend</a>

The app's backend.

An empty object adds a backend with default settings. Removing it deletes the backend and its data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#backend | Amplifygen3App#backend}

---

##### `sourceConfig`<sup>Optional</sup> <a name="sourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.sourceConfig"></a>

```typescript
public readonly sourceConfig: Amplifygen3AppSourceConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig">Amplifygen3AppSourceConfig</a>

The Git repository the app builds from. Specify exactly one source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#source_config | Amplifygen3App#source_config}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.tags"></a>

```typescript
public readonly tags: IResolvable | Amplifygen3AppTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>[]

Tags to apply to the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#tags | Amplifygen3App#tags}

---

##### `web`<sup>Optional</sup> <a name="web" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppConfig.property.web"></a>

```typescript
public readonly web: Amplifygen3AppWeb;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb">Amplifygen3AppWeb</a>

Web hosting settings for the app.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#web | Amplifygen3App#web}

---

### Amplifygen3AppPreviewEnvironment <a name="Amplifygen3AppPreviewEnvironment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppPreviewEnvironment: amplifygen3App.Amplifygen3AppPreviewEnvironment = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.environmentRoleArn">environmentRoleArn</a></code> | <code>string</code> | The ARN of the IAM role that the environment's compute assumes. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.backend">backend</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend">Amplifygen3AppPreviewEnvironmentBackend</a></code> | Backend settings for the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.environmentRolePermissionMode">environmentRolePermissionMode</a></code> | <code>string</code> | SCOPED limits the role with session policies; FULL assumes it with its full permissions. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.environmentVariables">environmentVariables</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a>[]</code> | Environment variables for the environment. Changes take effect on the next deployment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.gradualRolloutConfig">gradualRolloutConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfig</a></code> | How deployments roll out to the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.networkConfig">networkConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig">Amplifygen3AppPreviewEnvironmentNetworkConfig</a></code> | The network connectors that the environment's build and runtime compute use. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.sourceConfig">sourceConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig">Amplifygen3AppPreviewEnvironmentSourceConfig</a></code> | The source configuration of the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.wafLogConfigs">wafLogConfigs</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a>[]</code> | WAF log delivery settings. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.web">web</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb">Amplifygen3AppPreviewEnvironmentWeb</a></code> | Web hosting settings for the environment. |

---

##### `environmentRoleArn`<sup>Required</sup> <a name="environmentRoleArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.environmentRoleArn"></a>

```typescript
public readonly environmentRoleArn: string;
```

- *Type:* string

The ARN of the IAM role that the environment's compute assumes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_role_arn | Amplifygen3App#environment_role_arn}

---

##### `backend`<sup>Optional</sup> <a name="backend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.backend"></a>

```typescript
public readonly backend: Amplifygen3AppPreviewEnvironmentBackend;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend">Amplifygen3AppPreviewEnvironmentBackend</a>

Backend settings for the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#backend | Amplifygen3App#backend}

---

##### `environmentRolePermissionMode`<sup>Optional</sup> <a name="environmentRolePermissionMode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.environmentRolePermissionMode"></a>

```typescript
public readonly environmentRolePermissionMode: string;
```

- *Type:* string

SCOPED limits the role with session policies; FULL assumes it with its full permissions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_role_permission_mode | Amplifygen3App#environment_role_permission_mode}

---

##### `environmentVariables`<sup>Optional</sup> <a name="environmentVariables" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.environmentVariables"></a>

```typescript
public readonly environmentVariables: IResolvable | Amplifygen3AppPreviewEnvironmentEnvironmentVariables[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a>[]

Environment variables for the environment. Changes take effect on the next deployment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_variables | Amplifygen3App#environment_variables}

---

##### `gradualRolloutConfig`<sup>Optional</sup> <a name="gradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.gradualRolloutConfig"></a>

```typescript
public readonly gradualRolloutConfig: Amplifygen3AppPreviewEnvironmentGradualRolloutConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfig</a>

How deployments roll out to the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#gradual_rollout_config | Amplifygen3App#gradual_rollout_config}

---

##### `networkConfig`<sup>Optional</sup> <a name="networkConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.networkConfig"></a>

```typescript
public readonly networkConfig: Amplifygen3AppPreviewEnvironmentNetworkConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig">Amplifygen3AppPreviewEnvironmentNetworkConfig</a>

The network connectors that the environment's build and runtime compute use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#network_config | Amplifygen3App#network_config}

---

##### `sourceConfig`<sup>Optional</sup> <a name="sourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.sourceConfig"></a>

```typescript
public readonly sourceConfig: Amplifygen3AppPreviewEnvironmentSourceConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig">Amplifygen3AppPreviewEnvironmentSourceConfig</a>

The source configuration of the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#source_config | Amplifygen3App#source_config}

---

##### `wafLogConfigs`<sup>Optional</sup> <a name="wafLogConfigs" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.wafLogConfigs"></a>

```typescript
public readonly wafLogConfigs: IResolvable | Amplifygen3AppPreviewEnvironmentWafLogConfigs[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a>[]

WAF log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#waf_log_configs | Amplifygen3App#waf_log_configs}

---

##### `web`<sup>Optional</sup> <a name="web" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment.property.web"></a>

```typescript
public readonly web: Amplifygen3AppPreviewEnvironmentWeb;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb">Amplifygen3AppPreviewEnvironmentWeb</a>

Web hosting settings for the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#web | Amplifygen3App#web}

---

### Amplifygen3AppPreviewEnvironmentBackend <a name="Amplifygen3AppPreviewEnvironmentBackend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppPreviewEnvironmentBackend: amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend.property.auth">auth</a></code> | <code>string</code> | The authentication configuration document. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend.property.database">database</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase">Amplifygen3AppPreviewEnvironmentBackendDatabase</a></code> | Database settings for the environment's backend. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend.property.databaseLogConfig">databaseLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig</a></code> | Database log delivery settings. |

---

##### `auth`<sup>Optional</sup> <a name="auth" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend.property.auth"></a>

```typescript
public readonly auth: string;
```

- *Type:* string

The authentication configuration document.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#auth | Amplifygen3App#auth}

---

##### `database`<sup>Optional</sup> <a name="database" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend.property.database"></a>

```typescript
public readonly database: Amplifygen3AppPreviewEnvironmentBackendDatabase;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase">Amplifygen3AppPreviewEnvironmentBackendDatabase</a>

Database settings for the environment's backend.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#database | Amplifygen3App#database}

---

##### `databaseLogConfig`<sup>Optional</sup> <a name="databaseLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend.property.databaseLogConfig"></a>

```typescript
public readonly databaseLogConfig: Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig</a>

Database log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#database_log_config | Amplifygen3App#database_log_config}

---

### Amplifygen3AppPreviewEnvironmentBackendDatabase <a name="Amplifygen3AppPreviewEnvironmentBackendDatabase" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppPreviewEnvironmentBackendDatabase: amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase.property.backupRetentionDays">backupRetentionDays</a></code> | <code>number</code> | The number of days to keep database backups. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase.property.maxBackendCapacityUnits">maxBackendCapacityUnits</a></code> | <code>number</code> | The maximum backend capacity units. |

---

##### `backupRetentionDays`<sup>Optional</sup> <a name="backupRetentionDays" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase.property.backupRetentionDays"></a>

```typescript
public readonly backupRetentionDays: number;
```

- *Type:* number

The number of days to keep database backups.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#backup_retention_days | Amplifygen3App#backup_retention_days}

---

##### `maxBackendCapacityUnits`<sup>Optional</sup> <a name="maxBackendCapacityUnits" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase.property.maxBackendCapacityUnits"></a>

```typescript
public readonly maxBackendCapacityUnits: number;
```

- *Type:* number

The maximum backend capacity units.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#max_backend_capacity_units | Amplifygen3App#max_backend_capacity_units}

---

### Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig <a name="Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig: amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig.property.cloudwatchLogsConfig">cloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a></code> | Delivery of database logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig.property.s3Config">s3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config</a></code> | Delivery of database logs to Amazon S3. |

---

##### `cloudwatchLogsConfig`<sup>Optional</sup> <a name="cloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig.property.cloudwatchLogsConfig"></a>

```typescript
public readonly cloudwatchLogsConfig: Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a>

Delivery of database logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config | Amplifygen3App#cloudwatch_logs_config}

---

##### `s3Config`<sup>Optional</sup> <a name="s3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig.property.s3Config"></a>

```typescript
public readonly s3Config: Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config</a>

Delivery of database logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config | Amplifygen3App#s3_config}

---

### Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig <a name="Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig: amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.samplingRate">samplingRate</a></code> | <code>number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.status">status</a></code> | <code>string</code> | Whether delivery is enabled. |

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config <a name="Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config: amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config.property.bucketArn">bucketArn</a></code> | <code>string</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config.property.samplingRate">samplingRate</a></code> | <code>number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config.property.status">status</a></code> | <code>string</code> | Whether delivery is enabled. |

---

##### `bucketArn`<sup>Optional</sup> <a name="bucketArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config.property.bucketArn"></a>

```typescript
public readonly bucketArn: string;
```

- *Type:* string

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn | Amplifygen3App#bucket_arn}

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfigS3Config.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppPreviewEnvironmentEnvironmentVariables <a name="Amplifygen3AppPreviewEnvironmentEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppPreviewEnvironmentEnvironmentVariables: amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.comment">comment</a></code> | <code>string</code> | A comment about the environment variable. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.key">key</a></code> | <code>string</code> | The name of the environment variable. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.scope">scope</a></code> | <code>string</code> | Where the environment variable is available. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.type">type</a></code> | <code>string</code> | Whether the value is plaintext or sensitive. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.value">value</a></code> | <code>string</code> | The write-only value of the environment variable. |

---

##### `comment`<sup>Optional</sup> <a name="comment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.comment"></a>

```typescript
public readonly comment: string;
```

- *Type:* string

A comment about the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#comment | Amplifygen3App#comment}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

The name of the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#key | Amplifygen3App#key}

---

##### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.scope"></a>

```typescript
public readonly scope: string;
```

- *Type:* string

Where the environment variable is available.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#scope | Amplifygen3App#scope}

---

##### `type`<sup>Optional</sup> <a name="type" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.type"></a>

```typescript
public readonly type: string;
```

- *Type:* string

Whether the value is plaintext or sensitive.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#type | Amplifygen3App#type}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

The write-only value of the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#value | Amplifygen3App#value}

---

### Amplifygen3AppPreviewEnvironmentGradualRolloutConfig <a name="Amplifygen3AppPreviewEnvironmentGradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppPreviewEnvironmentGradualRolloutConfig: amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig.property.presetConfig">presetConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig</a></code> | A preset gradual rollout strategy. |

---

##### `presetConfig`<sup>Optional</sup> <a name="presetConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig.property.presetConfig"></a>

```typescript
public readonly presetConfig: Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig</a>

A preset gradual rollout strategy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#preset_config | Amplifygen3App#preset_config}

---

### Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig <a name="Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig: amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig.property.preset">preset</a></code> | <code>string</code> | The rollout preset. |

---

##### `preset`<sup>Optional</sup> <a name="preset" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig.property.preset"></a>

```typescript
public readonly preset: string;
```

- *Type:* string

The rollout preset.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#preset | Amplifygen3App#preset}

---

### Amplifygen3AppPreviewEnvironmentNetworkConfig <a name="Amplifygen3AppPreviewEnvironmentNetworkConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppPreviewEnvironmentNetworkConfig: amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig.property.buildNetworkConnectorArn">buildNetworkConnectorArn</a></code> | <code>string</code> | The ARN of the network connector that builds use. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig.property.computeNetworkConnectorArn">computeNetworkConnectorArn</a></code> | <code>string</code> | The ARN of the network connector that runtime compute uses. |

---

##### `buildNetworkConnectorArn`<sup>Optional</sup> <a name="buildNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig.property.buildNetworkConnectorArn"></a>

```typescript
public readonly buildNetworkConnectorArn: string;
```

- *Type:* string

The ARN of the network connector that builds use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#build_network_connector_arn | Amplifygen3App#build_network_connector_arn}

---

##### `computeNetworkConnectorArn`<sup>Optional</sup> <a name="computeNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig.property.computeNetworkConnectorArn"></a>

```typescript
public readonly computeNetworkConnectorArn: string;
```

- *Type:* string

The ARN of the network connector that runtime compute uses.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#compute_network_connector_arn | Amplifygen3App#compute_network_connector_arn}

---

### Amplifygen3AppPreviewEnvironmentSourceConfig <a name="Amplifygen3AppPreviewEnvironmentSourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppPreviewEnvironmentSourceConfig: amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig.property.gitSource">gitSource</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource">Amplifygen3AppPreviewEnvironmentSourceConfigGitSource</a></code> | The Git branches the environment deploys from. |

---

##### `gitSource`<sup>Optional</sup> <a name="gitSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig.property.gitSource"></a>

```typescript
public readonly gitSource: Amplifygen3AppPreviewEnvironmentSourceConfigGitSource;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource">Amplifygen3AppPreviewEnvironmentSourceConfigGitSource</a>

The Git branches the environment deploys from.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#git_source | Amplifygen3App#git_source}

---

### Amplifygen3AppPreviewEnvironmentSourceConfigGitSource <a name="Amplifygen3AppPreviewEnvironmentSourceConfigGitSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppPreviewEnvironmentSourceConfigGitSource: amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource.property.branchMatchPatterns">branchMatchPatterns</a></code> | <code>string[]</code> | Patterns of the branches that the environment deploys. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource.property.deploymentTriggerEvents">deploymentTriggerEvents</a></code> | <code>string[]</code> | The Git events that start a deployment. |

---

##### `branchMatchPatterns`<sup>Optional</sup> <a name="branchMatchPatterns" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource.property.branchMatchPatterns"></a>

```typescript
public readonly branchMatchPatterns: string[];
```

- *Type:* string[]

Patterns of the branches that the environment deploys.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#branch_match_patterns | Amplifygen3App#branch_match_patterns}

---

##### `deploymentTriggerEvents`<sup>Optional</sup> <a name="deploymentTriggerEvents" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource.property.deploymentTriggerEvents"></a>

```typescript
public readonly deploymentTriggerEvents: string[];
```

- *Type:* string[]

The Git events that start a deployment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#deployment_trigger_events | Amplifygen3App#deployment_trigger_events}

---

### Amplifygen3AppPreviewEnvironmentWafLogConfigs <a name="Amplifygen3AppPreviewEnvironmentWafLogConfigs" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppPreviewEnvironmentWafLogConfigs: amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs.property.cloudwatchLogsConfig">cloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig</a></code> | Delivery of WAF logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs.property.s3Config">s3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config</a></code> | Delivery of WAF logs to Amazon S3. |

---

##### `cloudwatchLogsConfig`<sup>Optional</sup> <a name="cloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs.property.cloudwatchLogsConfig"></a>

```typescript
public readonly cloudwatchLogsConfig: Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig</a>

Delivery of WAF logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config | Amplifygen3App#cloudwatch_logs_config}

---

##### `s3Config`<sup>Optional</sup> <a name="s3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs.property.s3Config"></a>

```typescript
public readonly s3Config: Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config</a>

Delivery of WAF logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config | Amplifygen3App#s3_config}

---

### Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig <a name="Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig: amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.property.logGroupArn">logGroupArn</a></code> | <code>string</code> | The ARN of the log group that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.property.samplingRate">samplingRate</a></code> | <code>number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.property.scope">scope</a></code> | <code>string</code> | Which requests to log. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.property.status">status</a></code> | <code>string</code> | Whether delivery is enabled. |

---

##### `logGroupArn`<sup>Optional</sup> <a name="logGroupArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.property.logGroupArn"></a>

```typescript
public readonly logGroupArn: string;
```

- *Type:* string

The ARN of the log group that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#log_group_arn | Amplifygen3App#log_group_arn}

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.property.scope"></a>

```typescript
public readonly scope: string;
```

- *Type:* string

Which requests to log.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#scope | Amplifygen3App#scope}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config <a name="Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config: amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.property.bucketArn">bucketArn</a></code> | <code>string</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.property.samplingRate">samplingRate</a></code> | <code>number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.property.scope">scope</a></code> | <code>string</code> | Which requests to log. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.property.status">status</a></code> | <code>string</code> | Whether delivery is enabled. |

---

##### `bucketArn`<sup>Optional</sup> <a name="bucketArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.property.bucketArn"></a>

```typescript
public readonly bucketArn: string;
```

- *Type:* string

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn | Amplifygen3App#bucket_arn}

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.property.scope"></a>

```typescript
public readonly scope: string;
```

- *Type:* string

Which requests to log.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#scope | Amplifygen3App#scope}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppPreviewEnvironmentWeb <a name="Amplifygen3AppPreviewEnvironmentWeb" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppPreviewEnvironmentWeb: amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb.property.accessLogConfig">accessLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfig</a></code> | Access log delivery settings. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb.property.environmentAliasConfig">environmentAliasConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig</a></code> | How the environment alias routes traffic. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb.property.skewProtectionConfig">skewProtectionConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig</a></code> | Skew protection settings. |

---

##### `accessLogConfig`<sup>Optional</sup> <a name="accessLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb.property.accessLogConfig"></a>

```typescript
public readonly accessLogConfig: Amplifygen3AppPreviewEnvironmentWebAccessLogConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfig</a>

Access log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#access_log_config | Amplifygen3App#access_log_config}

---

##### `environmentAliasConfig`<sup>Optional</sup> <a name="environmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb.property.environmentAliasConfig"></a>

```typescript
public readonly environmentAliasConfig: Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig</a>

How the environment alias routes traffic.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_alias_config | Amplifygen3App#environment_alias_config}

---

##### `skewProtectionConfig`<sup>Optional</sup> <a name="skewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb.property.skewProtectionConfig"></a>

```typescript
public readonly skewProtectionConfig: Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig</a>

Skew protection settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#skew_protection_config | Amplifygen3App#skew_protection_config}

---

### Amplifygen3AppPreviewEnvironmentWebAccessLogConfig <a name="Amplifygen3AppPreviewEnvironmentWebAccessLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppPreviewEnvironmentWebAccessLogConfig: amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig.property.cloudwatchLogsConfig">cloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a></code> | Delivery of access logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig.property.s3Config">s3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config</a></code> | Delivery of access logs to Amazon S3. |

---

##### `cloudwatchLogsConfig`<sup>Optional</sup> <a name="cloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig.property.cloudwatchLogsConfig"></a>

```typescript
public readonly cloudwatchLogsConfig: Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

Delivery of access logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config | Amplifygen3App#cloudwatch_logs_config}

---

##### `s3Config`<sup>Optional</sup> <a name="s3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig.property.s3Config"></a>

```typescript
public readonly s3Config: Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config</a>

Delivery of access logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config | Amplifygen3App#s3_config}

---

### Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig <a name="Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig: amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.samplingRate">samplingRate</a></code> | <code>number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.status">status</a></code> | <code>string</code> | Whether delivery is enabled. |

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config <a name="Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config: amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config.property.bucketArn">bucketArn</a></code> | <code>string</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config.property.samplingRate">samplingRate</a></code> | <code>number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config.property.status">status</a></code> | <code>string</code> | Whether delivery is enabled. |

---

##### `bucketArn`<sup>Optional</sup> <a name="bucketArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config.property.bucketArn"></a>

```typescript
public readonly bucketArn: string;
```

- *Type:* string

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn | Amplifygen3App#bucket_arn}

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig <a name="Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig: amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig.property.routingMode">routingMode</a></code> | <code>string</code> | The routing mode. |

---

##### `routingMode`<sup>Optional</sup> <a name="routingMode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig.property.routingMode"></a>

```typescript
public readonly routingMode: string;
```

- *Type:* string

The routing mode.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#routing_mode | Amplifygen3App#routing_mode}

---

### Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig <a name="Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig: amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig.property.cookieMaxAgeSeconds">cookieMaxAgeSeconds</a></code> | <code>number</code> | The maximum age of the skew protection cookie, in seconds. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig.property.status">status</a></code> | <code>string</code> | Whether skew protection is enabled. |

---

##### `cookieMaxAgeSeconds`<sup>Optional</sup> <a name="cookieMaxAgeSeconds" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig.property.cookieMaxAgeSeconds"></a>

```typescript
public readonly cookieMaxAgeSeconds: number;
```

- *Type:* number

The maximum age of the skew protection cookie, in seconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cookie_max_age_seconds | Amplifygen3App#cookie_max_age_seconds}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

Whether skew protection is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppProductionEnvironment <a name="Amplifygen3AppProductionEnvironment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppProductionEnvironment: amplifygen3App.Amplifygen3AppProductionEnvironment = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.environmentRoleArn">environmentRoleArn</a></code> | <code>string</code> | The ARN of the IAM role that the environment's compute assumes. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.backend">backend</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend">Amplifygen3AppProductionEnvironmentBackend</a></code> | Backend settings for the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.environmentRolePermissionMode">environmentRolePermissionMode</a></code> | <code>string</code> | SCOPED limits the role with session policies; FULL assumes it with its full permissions. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.environmentVariables">environmentVariables</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables">Amplifygen3AppProductionEnvironmentEnvironmentVariables</a>[]</code> | Environment variables for the environment. Changes take effect on the next deployment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.gradualRolloutConfig">gradualRolloutConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfig">Amplifygen3AppProductionEnvironmentGradualRolloutConfig</a></code> | How deployments roll out to the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.networkConfig">networkConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig">Amplifygen3AppProductionEnvironmentNetworkConfig</a></code> | The network connectors that the environment's build and runtime compute use. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.sourceConfig">sourceConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfig">Amplifygen3AppProductionEnvironmentSourceConfig</a></code> | The source configuration of the environment. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.wafLogConfigs">wafLogConfigs</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs">Amplifygen3AppProductionEnvironmentWafLogConfigs</a>[]</code> | WAF log delivery settings. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.web">web</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb">Amplifygen3AppProductionEnvironmentWeb</a></code> | Web hosting settings for the environment. |

---

##### `environmentRoleArn`<sup>Required</sup> <a name="environmentRoleArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.environmentRoleArn"></a>

```typescript
public readonly environmentRoleArn: string;
```

- *Type:* string

The ARN of the IAM role that the environment's compute assumes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_role_arn | Amplifygen3App#environment_role_arn}

---

##### `backend`<sup>Optional</sup> <a name="backend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.backend"></a>

```typescript
public readonly backend: Amplifygen3AppProductionEnvironmentBackend;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend">Amplifygen3AppProductionEnvironmentBackend</a>

Backend settings for the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#backend | Amplifygen3App#backend}

---

##### `environmentRolePermissionMode`<sup>Optional</sup> <a name="environmentRolePermissionMode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.environmentRolePermissionMode"></a>

```typescript
public readonly environmentRolePermissionMode: string;
```

- *Type:* string

SCOPED limits the role with session policies; FULL assumes it with its full permissions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_role_permission_mode | Amplifygen3App#environment_role_permission_mode}

---

##### `environmentVariables`<sup>Optional</sup> <a name="environmentVariables" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.environmentVariables"></a>

```typescript
public readonly environmentVariables: IResolvable | Amplifygen3AppProductionEnvironmentEnvironmentVariables[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables">Amplifygen3AppProductionEnvironmentEnvironmentVariables</a>[]

Environment variables for the environment. Changes take effect on the next deployment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_variables | Amplifygen3App#environment_variables}

---

##### `gradualRolloutConfig`<sup>Optional</sup> <a name="gradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.gradualRolloutConfig"></a>

```typescript
public readonly gradualRolloutConfig: Amplifygen3AppProductionEnvironmentGradualRolloutConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfig">Amplifygen3AppProductionEnvironmentGradualRolloutConfig</a>

How deployments roll out to the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#gradual_rollout_config | Amplifygen3App#gradual_rollout_config}

---

##### `networkConfig`<sup>Optional</sup> <a name="networkConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.networkConfig"></a>

```typescript
public readonly networkConfig: Amplifygen3AppProductionEnvironmentNetworkConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig">Amplifygen3AppProductionEnvironmentNetworkConfig</a>

The network connectors that the environment's build and runtime compute use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#network_config | Amplifygen3App#network_config}

---

##### `sourceConfig`<sup>Optional</sup> <a name="sourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.sourceConfig"></a>

```typescript
public readonly sourceConfig: Amplifygen3AppProductionEnvironmentSourceConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfig">Amplifygen3AppProductionEnvironmentSourceConfig</a>

The source configuration of the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#source_config | Amplifygen3App#source_config}

---

##### `wafLogConfigs`<sup>Optional</sup> <a name="wafLogConfigs" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.wafLogConfigs"></a>

```typescript
public readonly wafLogConfigs: IResolvable | Amplifygen3AppProductionEnvironmentWafLogConfigs[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs">Amplifygen3AppProductionEnvironmentWafLogConfigs</a>[]

WAF log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#waf_log_configs | Amplifygen3App#waf_log_configs}

---

##### `web`<sup>Optional</sup> <a name="web" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironment.property.web"></a>

```typescript
public readonly web: Amplifygen3AppProductionEnvironmentWeb;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb">Amplifygen3AppProductionEnvironmentWeb</a>

Web hosting settings for the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#web | Amplifygen3App#web}

---

### Amplifygen3AppProductionEnvironmentBackend <a name="Amplifygen3AppProductionEnvironmentBackend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppProductionEnvironmentBackend: amplifygen3App.Amplifygen3AppProductionEnvironmentBackend = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend.property.auth">auth</a></code> | <code>string</code> | The authentication configuration document. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend.property.database">database</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase">Amplifygen3AppProductionEnvironmentBackendDatabase</a></code> | Database settings for the environment's backend. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend.property.databaseLogConfig">databaseLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig">Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig</a></code> | Database log delivery settings. |

---

##### `auth`<sup>Optional</sup> <a name="auth" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend.property.auth"></a>

```typescript
public readonly auth: string;
```

- *Type:* string

The authentication configuration document.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#auth | Amplifygen3App#auth}

---

##### `database`<sup>Optional</sup> <a name="database" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend.property.database"></a>

```typescript
public readonly database: Amplifygen3AppProductionEnvironmentBackendDatabase;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase">Amplifygen3AppProductionEnvironmentBackendDatabase</a>

Database settings for the environment's backend.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#database | Amplifygen3App#database}

---

##### `databaseLogConfig`<sup>Optional</sup> <a name="databaseLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackend.property.databaseLogConfig"></a>

```typescript
public readonly databaseLogConfig: Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig">Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig</a>

Database log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#database_log_config | Amplifygen3App#database_log_config}

---

### Amplifygen3AppProductionEnvironmentBackendDatabase <a name="Amplifygen3AppProductionEnvironmentBackendDatabase" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppProductionEnvironmentBackendDatabase: amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase.property.backupRetentionDays">backupRetentionDays</a></code> | <code>number</code> | The number of days to keep database backups. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase.property.maxBackendCapacityUnits">maxBackendCapacityUnits</a></code> | <code>number</code> | The maximum backend capacity units. |

---

##### `backupRetentionDays`<sup>Optional</sup> <a name="backupRetentionDays" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase.property.backupRetentionDays"></a>

```typescript
public readonly backupRetentionDays: number;
```

- *Type:* number

The number of days to keep database backups.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#backup_retention_days | Amplifygen3App#backup_retention_days}

---

##### `maxBackendCapacityUnits`<sup>Optional</sup> <a name="maxBackendCapacityUnits" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabase.property.maxBackendCapacityUnits"></a>

```typescript
public readonly maxBackendCapacityUnits: number;
```

- *Type:* number

The maximum backend capacity units.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#max_backend_capacity_units | Amplifygen3App#max_backend_capacity_units}

---

### Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig <a name="Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig: amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig.property.cloudwatchLogsConfig">cloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a></code> | Delivery of database logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig.property.s3Config">s3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config</a></code> | Delivery of database logs to Amazon S3. |

---

##### `cloudwatchLogsConfig`<sup>Optional</sup> <a name="cloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig.property.cloudwatchLogsConfig"></a>

```typescript
public readonly cloudwatchLogsConfig: Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig">Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig</a>

Delivery of database logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config | Amplifygen3App#cloudwatch_logs_config}

---

##### `s3Config`<sup>Optional</sup> <a name="s3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfig.property.s3Config"></a>

```typescript
public readonly s3Config: Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config">Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config</a>

Delivery of database logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config | Amplifygen3App#s3_config}

---

### Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig <a name="Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig: amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.samplingRate">samplingRate</a></code> | <code>number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.status">status</a></code> | <code>string</code> | Whether delivery is enabled. |

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfig.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config <a name="Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config: amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config.property.bucketArn">bucketArn</a></code> | <code>string</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config.property.samplingRate">samplingRate</a></code> | <code>number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config.property.status">status</a></code> | <code>string</code> | Whether delivery is enabled. |

---

##### `bucketArn`<sup>Optional</sup> <a name="bucketArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config.property.bucketArn"></a>

```typescript
public readonly bucketArn: string;
```

- *Type:* string

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn | Amplifygen3App#bucket_arn}

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentBackendDatabaseLogConfigS3Config.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppProductionEnvironmentEnvironmentVariables <a name="Amplifygen3AppProductionEnvironmentEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppProductionEnvironmentEnvironmentVariables: amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.comment">comment</a></code> | <code>string</code> | A comment about the environment variable. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.key">key</a></code> | <code>string</code> | The name of the environment variable. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.scope">scope</a></code> | <code>string</code> | Where the environment variable is available. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.type">type</a></code> | <code>string</code> | Whether the value is plaintext or sensitive. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.value">value</a></code> | <code>string</code> | The write-only value of the environment variable. |

---

##### `comment`<sup>Optional</sup> <a name="comment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.comment"></a>

```typescript
public readonly comment: string;
```

- *Type:* string

A comment about the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#comment | Amplifygen3App#comment}

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

The name of the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#key | Amplifygen3App#key}

---

##### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.scope"></a>

```typescript
public readonly scope: string;
```

- *Type:* string

Where the environment variable is available.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#scope | Amplifygen3App#scope}

---

##### `type`<sup>Optional</sup> <a name="type" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.type"></a>

```typescript
public readonly type: string;
```

- *Type:* string

Whether the value is plaintext or sensitive.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#type | Amplifygen3App#type}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentEnvironmentVariables.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

The write-only value of the environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#value | Amplifygen3App#value}

---

### Amplifygen3AppProductionEnvironmentGradualRolloutConfig <a name="Amplifygen3AppProductionEnvironmentGradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfig.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppProductionEnvironmentGradualRolloutConfig: amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfig.property.presetConfig">presetConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig</a></code> | A preset gradual rollout strategy. |

---

##### `presetConfig`<sup>Optional</sup> <a name="presetConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfig.property.presetConfig"></a>

```typescript
public readonly presetConfig: Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig</a>

A preset gradual rollout strategy.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#preset_config | Amplifygen3App#preset_config}

---

### Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig <a name="Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig: amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig.property.preset">preset</a></code> | <code>string</code> | The rollout preset. |

---

##### `preset`<sup>Optional</sup> <a name="preset" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentGradualRolloutConfigPresetConfig.property.preset"></a>

```typescript
public readonly preset: string;
```

- *Type:* string

The rollout preset.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#preset | Amplifygen3App#preset}

---

### Amplifygen3AppProductionEnvironmentNetworkConfig <a name="Amplifygen3AppProductionEnvironmentNetworkConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppProductionEnvironmentNetworkConfig: amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig.property.buildNetworkConnectorArn">buildNetworkConnectorArn</a></code> | <code>string</code> | The ARN of the network connector that builds use. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig.property.computeNetworkConnectorArn">computeNetworkConnectorArn</a></code> | <code>string</code> | The ARN of the network connector that runtime compute uses. |

---

##### `buildNetworkConnectorArn`<sup>Optional</sup> <a name="buildNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig.property.buildNetworkConnectorArn"></a>

```typescript
public readonly buildNetworkConnectorArn: string;
```

- *Type:* string

The ARN of the network connector that builds use.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#build_network_connector_arn | Amplifygen3App#build_network_connector_arn}

---

##### `computeNetworkConnectorArn`<sup>Optional</sup> <a name="computeNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentNetworkConfig.property.computeNetworkConnectorArn"></a>

```typescript
public readonly computeNetworkConnectorArn: string;
```

- *Type:* string

The ARN of the network connector that runtime compute uses.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#compute_network_connector_arn | Amplifygen3App#compute_network_connector_arn}

---

### Amplifygen3AppProductionEnvironmentSourceConfig <a name="Amplifygen3AppProductionEnvironmentSourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfig.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppProductionEnvironmentSourceConfig: amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfig.property.gitSource">gitSource</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource">Amplifygen3AppProductionEnvironmentSourceConfigGitSource</a></code> | The Git branches the environment deploys from. |

---

##### `gitSource`<sup>Optional</sup> <a name="gitSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfig.property.gitSource"></a>

```typescript
public readonly gitSource: Amplifygen3AppProductionEnvironmentSourceConfigGitSource;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource">Amplifygen3AppProductionEnvironmentSourceConfigGitSource</a>

The Git branches the environment deploys from.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#git_source | Amplifygen3App#git_source}

---

### Amplifygen3AppProductionEnvironmentSourceConfigGitSource <a name="Amplifygen3AppProductionEnvironmentSourceConfigGitSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppProductionEnvironmentSourceConfigGitSource: amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource.property.branchMatchPatterns">branchMatchPatterns</a></code> | <code>string[]</code> | Patterns of the branches that the environment deploys. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource.property.deploymentTriggerEvents">deploymentTriggerEvents</a></code> | <code>string[]</code> | The Git events that start a deployment. |

---

##### `branchMatchPatterns`<sup>Optional</sup> <a name="branchMatchPatterns" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource.property.branchMatchPatterns"></a>

```typescript
public readonly branchMatchPatterns: string[];
```

- *Type:* string[]

Patterns of the branches that the environment deploys.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#branch_match_patterns | Amplifygen3App#branch_match_patterns}

---

##### `deploymentTriggerEvents`<sup>Optional</sup> <a name="deploymentTriggerEvents" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentSourceConfigGitSource.property.deploymentTriggerEvents"></a>

```typescript
public readonly deploymentTriggerEvents: string[];
```

- *Type:* string[]

The Git events that start a deployment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#deployment_trigger_events | Amplifygen3App#deployment_trigger_events}

---

### Amplifygen3AppProductionEnvironmentWafLogConfigs <a name="Amplifygen3AppProductionEnvironmentWafLogConfigs" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppProductionEnvironmentWafLogConfigs: amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs.property.cloudwatchLogsConfig">cloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig</a></code> | Delivery of WAF logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs.property.s3Config">s3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config">Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config</a></code> | Delivery of WAF logs to Amazon S3. |

---

##### `cloudwatchLogsConfig`<sup>Optional</sup> <a name="cloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs.property.cloudwatchLogsConfig"></a>

```typescript
public readonly cloudwatchLogsConfig: Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig</a>

Delivery of WAF logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config | Amplifygen3App#cloudwatch_logs_config}

---

##### `s3Config`<sup>Optional</sup> <a name="s3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigs.property.s3Config"></a>

```typescript
public readonly s3Config: Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config">Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config</a>

Delivery of WAF logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config | Amplifygen3App#s3_config}

---

### Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig <a name="Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig: amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.property.logGroupArn">logGroupArn</a></code> | <code>string</code> | The ARN of the log group that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.property.samplingRate">samplingRate</a></code> | <code>number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.property.scope">scope</a></code> | <code>string</code> | Which requests to log. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.property.status">status</a></code> | <code>string</code> | Whether delivery is enabled. |

---

##### `logGroupArn`<sup>Optional</sup> <a name="logGroupArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.property.logGroupArn"></a>

```typescript
public readonly logGroupArn: string;
```

- *Type:* string

The ARN of the log group that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#log_group_arn | Amplifygen3App#log_group_arn}

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.property.scope"></a>

```typescript
public readonly scope: string;
```

- *Type:* string

Which requests to log.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#scope | Amplifygen3App#scope}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsCloudwatchLogsConfig.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config <a name="Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppProductionEnvironmentWafLogConfigsS3Config: amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.property.bucketArn">bucketArn</a></code> | <code>string</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.property.samplingRate">samplingRate</a></code> | <code>number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.property.scope">scope</a></code> | <code>string</code> | Which requests to log. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.property.status">status</a></code> | <code>string</code> | Whether delivery is enabled. |

---

##### `bucketArn`<sup>Optional</sup> <a name="bucketArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.property.bucketArn"></a>

```typescript
public readonly bucketArn: string;
```

- *Type:* string

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn | Amplifygen3App#bucket_arn}

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `scope`<sup>Optional</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.property.scope"></a>

```typescript
public readonly scope: string;
```

- *Type:* string

Which requests to log.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#scope | Amplifygen3App#scope}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWafLogConfigsS3Config.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppProductionEnvironmentWeb <a name="Amplifygen3AppProductionEnvironmentWeb" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppProductionEnvironmentWeb: amplifygen3App.Amplifygen3AppProductionEnvironmentWeb = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb.property.accessLogConfig">accessLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig">Amplifygen3AppProductionEnvironmentWebAccessLogConfig</a></code> | Access log delivery settings. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb.property.environmentAliasConfig">environmentAliasConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig</a></code> | How the environment alias routes traffic. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb.property.skewProtectionConfig">skewProtectionConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig">Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig</a></code> | Skew protection settings. |

---

##### `accessLogConfig`<sup>Optional</sup> <a name="accessLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb.property.accessLogConfig"></a>

```typescript
public readonly accessLogConfig: Amplifygen3AppProductionEnvironmentWebAccessLogConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig">Amplifygen3AppProductionEnvironmentWebAccessLogConfig</a>

Access log delivery settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#access_log_config | Amplifygen3App#access_log_config}

---

##### `environmentAliasConfig`<sup>Optional</sup> <a name="environmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb.property.environmentAliasConfig"></a>

```typescript
public readonly environmentAliasConfig: Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig</a>

How the environment alias routes traffic.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#environment_alias_config | Amplifygen3App#environment_alias_config}

---

##### `skewProtectionConfig`<sup>Optional</sup> <a name="skewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWeb.property.skewProtectionConfig"></a>

```typescript
public readonly skewProtectionConfig: Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig">Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig</a>

Skew protection settings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#skew_protection_config | Amplifygen3App#skew_protection_config}

---

### Amplifygen3AppProductionEnvironmentWebAccessLogConfig <a name="Amplifygen3AppProductionEnvironmentWebAccessLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppProductionEnvironmentWebAccessLogConfig: amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig.property.cloudwatchLogsConfig">cloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a></code> | Delivery of access logs to CloudWatch Logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig.property.s3Config">s3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config</a></code> | Delivery of access logs to Amazon S3. |

---

##### `cloudwatchLogsConfig`<sup>Optional</sup> <a name="cloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig.property.cloudwatchLogsConfig"></a>

```typescript
public readonly cloudwatchLogsConfig: Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

Delivery of access logs to CloudWatch Logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config | Amplifygen3App#cloudwatch_logs_config}

---

##### `s3Config`<sup>Optional</sup> <a name="s3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfig.property.s3Config"></a>

```typescript
public readonly s3Config: Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config</a>

Delivery of access logs to Amazon S3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config | Amplifygen3App#s3_config}

---

### Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig <a name="Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig: amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.samplingRate">samplingRate</a></code> | <code>number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.status">status</a></code> | <code>string</code> | Whether delivery is enabled. |

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfig.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config <a name="Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config: amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config.property.bucketArn">bucketArn</a></code> | <code>string</code> | The ARN of the bucket that receives the logs. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config.property.samplingRate">samplingRate</a></code> | <code>number</code> | The percentage of requests to log, from 0 to 100. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config.property.status">status</a></code> | <code>string</code> | Whether delivery is enabled. |

---

##### `bucketArn`<sup>Optional</sup> <a name="bucketArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config.property.bucketArn"></a>

```typescript
public readonly bucketArn: string;
```

- *Type:* string

The ARN of the bucket that receives the logs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn | Amplifygen3App#bucket_arn}

---

##### `samplingRate`<sup>Optional</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

The percentage of requests to log, from 0 to 100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate | Amplifygen3App#sampling_rate}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebAccessLogConfigS3Config.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

Whether delivery is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig <a name="Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig: amplifygen3App.Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig.property.routingMode">routingMode</a></code> | <code>string</code> | The routing mode. |

---

##### `routingMode`<sup>Optional</sup> <a name="routingMode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebEnvironmentAliasConfig.property.routingMode"></a>

```typescript
public readonly routingMode: string;
```

- *Type:* string

The routing mode.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#routing_mode | Amplifygen3App#routing_mode}

---

### Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig <a name="Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppProductionEnvironmentWebSkewProtectionConfig: amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig.property.cookieMaxAgeSeconds">cookieMaxAgeSeconds</a></code> | <code>number</code> | The maximum age of the skew protection cookie, in seconds. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig.property.status">status</a></code> | <code>string</code> | Whether skew protection is enabled. |

---

##### `cookieMaxAgeSeconds`<sup>Optional</sup> <a name="cookieMaxAgeSeconds" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig.property.cookieMaxAgeSeconds"></a>

```typescript
public readonly cookieMaxAgeSeconds: number;
```

- *Type:* number

The maximum age of the skew protection cookie, in seconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#cookie_max_age_seconds | Amplifygen3App#cookie_max_age_seconds}

---

##### `status`<sup>Optional</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppProductionEnvironmentWebSkewProtectionConfig.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

Whether skew protection is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#status | Amplifygen3App#status}

---

### Amplifygen3AppSourceConfig <a name="Amplifygen3AppSourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppSourceConfig: amplifygen3App.Amplifygen3AppSourceConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig.property.gitHubSource">gitHubSource</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource">Amplifygen3AppSourceConfigGitHubSource</a></code> | A GitHub repository source. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig.property.gitLabSource">gitLabSource</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource">Amplifygen3AppSourceConfigGitLabSource</a></code> | A GitLab repository source. |

---

##### `gitHubSource`<sup>Optional</sup> <a name="gitHubSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig.property.gitHubSource"></a>

```typescript
public readonly gitHubSource: Amplifygen3AppSourceConfigGitHubSource;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource">Amplifygen3AppSourceConfigGitHubSource</a>

A GitHub repository source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#git_hub_source | Amplifygen3App#git_hub_source}

---

##### `gitLabSource`<sup>Optional</sup> <a name="gitLabSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig.property.gitLabSource"></a>

```typescript
public readonly gitLabSource: Amplifygen3AppSourceConfigGitLabSource;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource">Amplifygen3AppSourceConfigGitLabSource</a>

A GitLab repository source.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#git_lab_source | Amplifygen3App#git_lab_source}

---

### Amplifygen3AppSourceConfigGitHubSource <a name="Amplifygen3AppSourceConfigGitHubSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppSourceConfigGitHubSource: amplifygen3App.Amplifygen3AppSourceConfigGitHubSource = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource.property.productionBranch">productionBranch</a></code> | <code>string</code> | The branch that the production environment deploys. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource.property.repositoryUrl">repositoryUrl</a></code> | <code>string</code> | The URL of the repository. |

---

##### `productionBranch`<sup>Optional</sup> <a name="productionBranch" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource.property.productionBranch"></a>

```typescript
public readonly productionBranch: string;
```

- *Type:* string

The branch that the production environment deploys.

CreateApp uses it only to set the branch patterns of the production and preview environments; the app does not keep it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#production_branch | Amplifygen3App#production_branch}

---

##### `repositoryUrl`<sup>Optional</sup> <a name="repositoryUrl" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource.property.repositoryUrl"></a>

```typescript
public readonly repositoryUrl: string;
```

- *Type:* string

The URL of the repository.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#repository_url | Amplifygen3App#repository_url}

---

### Amplifygen3AppSourceConfigGitLabSource <a name="Amplifygen3AppSourceConfigGitLabSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppSourceConfigGitLabSource: amplifygen3App.Amplifygen3AppSourceConfigGitLabSource = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource.property.owner">owner</a></code> | <code>string</code> | The owner of the repository. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource.property.productionBranch">productionBranch</a></code> | <code>string</code> | The branch that the production environment deploys. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource.property.repositoryUrl">repositoryUrl</a></code> | <code>string</code> | The URL of the repository. |

---

##### `owner`<sup>Optional</sup> <a name="owner" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource.property.owner"></a>

```typescript
public readonly owner: string;
```

- *Type:* string

The owner of the repository.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#owner | Amplifygen3App#owner}

---

##### `productionBranch`<sup>Optional</sup> <a name="productionBranch" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource.property.productionBranch"></a>

```typescript
public readonly productionBranch: string;
```

- *Type:* string

The branch that the production environment deploys.

CreateApp uses it only to set the branch patterns of the production and preview environments; the app does not keep it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#production_branch | Amplifygen3App#production_branch}

---

##### `repositoryUrl`<sup>Optional</sup> <a name="repositoryUrl" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource.property.repositoryUrl"></a>

```typescript
public readonly repositoryUrl: string;
```

- *Type:* string

The URL of the repository.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#repository_url | Amplifygen3App#repository_url}

---

### Amplifygen3AppTags <a name="Amplifygen3AppTags" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppTags: amplifygen3App.Amplifygen3AppTags = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags.property.key">key</a></code> | <code>string</code> | The tag key. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags.property.value">value</a></code> | <code>string</code> | The tag value. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

The tag key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#key | Amplifygen3App#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

The tag value.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#value | Amplifygen3App#value}

---

### Amplifygen3AppWeb <a name="Amplifygen3AppWeb" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppWeb: amplifygen3App.Amplifygen3AppWeb = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb.property.buildConfig">buildConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig">Amplifygen3AppWebBuildConfig</a></code> | How the app's frontend is built. |

---

##### `buildConfig`<sup>Optional</sup> <a name="buildConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb.property.buildConfig"></a>

```typescript
public readonly buildConfig: Amplifygen3AppWebBuildConfig;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig">Amplifygen3AppWebBuildConfig</a>

How the app's frontend is built.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#build_config | Amplifygen3App#build_config}

---

### Amplifygen3AppWebBuildConfig <a name="Amplifygen3AppWebBuildConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

const amplifygen3AppWebBuildConfig: amplifygen3App.Amplifygen3AppWebBuildConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.property.buildCommand">buildCommand</a></code> | <code>string</code> | The command that builds the app. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.property.installCommand">installCommand</a></code> | <code>string</code> | The command that installs dependencies. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.property.outputDirectory">outputDirectory</a></code> | <code>string</code> | The directory that the build writes its output to. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.property.rootDirectory">rootDirectory</a></code> | <code>string</code> | The directory, relative to the repository root, that the build runs in. |

---

##### `buildCommand`<sup>Optional</sup> <a name="buildCommand" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.property.buildCommand"></a>

```typescript
public readonly buildCommand: string;
```

- *Type:* string

The command that builds the app.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#build_command | Amplifygen3App#build_command}

---

##### `installCommand`<sup>Optional</sup> <a name="installCommand" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.property.installCommand"></a>

```typescript
public readonly installCommand: string;
```

- *Type:* string

The command that installs dependencies.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#install_command | Amplifygen3App#install_command}

---

##### `outputDirectory`<sup>Optional</sup> <a name="outputDirectory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.property.outputDirectory"></a>

```typescript
public readonly outputDirectory: string;
```

- *Type:* string

The directory that the build writes its output to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#output_directory | Amplifygen3App#output_directory}

---

##### `rootDirectory`<sup>Optional</sup> <a name="rootDirectory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig.property.rootDirectory"></a>

```typescript
public readonly rootDirectory: string;
```

- *Type:* string

The directory, relative to the repository root, that the build runs in.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/amplifygen3_app#root_directory | Amplifygen3App#root_directory}

---

## Classes <a name="Classes" id="Classes"></a>

### Amplifygen3AppBackendOutputReference <a name="Amplifygen3AppBackendOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

new amplifygen3App.Amplifygen3AppBackendOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetMigrationsDirectory` <a name="resetMigrationsDirectory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.resetMigrationsDirectory"></a>

```typescript
public resetMigrationsDirectory(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.migrationsDirectoryInput">migrationsDirectoryInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.migrationsDirectory">migrationsDirectory</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend">Amplifygen3AppBackend</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `migrationsDirectoryInput`<sup>Optional</sup> <a name="migrationsDirectoryInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.migrationsDirectoryInput"></a>

```typescript
public readonly migrationsDirectoryInput: string;
```

- *Type:* string

---

##### `migrationsDirectory`<sup>Required</sup> <a name="migrationsDirectory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.migrationsDirectory"></a>

```typescript
public readonly migrationsDirectory: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackendOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3AppBackend;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppBackend">Amplifygen3AppBackend</a>

---


### Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference <a name="Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

new amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetBackupRetentionDays` <a name="resetBackupRetentionDays" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.resetBackupRetentionDays"></a>

```typescript
public resetBackupRetentionDays(): void
```

##### `resetMaxBackendCapacityUnits` <a name="resetMaxBackendCapacityUnits" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.resetMaxBackendCapacityUnits"></a>

```typescript
public resetMaxBackendCapacityUnits(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.backupRetentionDaysInput">backupRetentionDaysInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnitsInput">maxBackendCapacityUnitsInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.backupRetentionDays">backupRetentionDays</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnits">maxBackendCapacityUnits</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase">Amplifygen3AppPreviewEnvironmentBackendDatabase</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `backupRetentionDaysInput`<sup>Optional</sup> <a name="backupRetentionDaysInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.backupRetentionDaysInput"></a>

```typescript
public readonly backupRetentionDaysInput: number;
```

- *Type:* number

---

##### `maxBackendCapacityUnitsInput`<sup>Optional</sup> <a name="maxBackendCapacityUnitsInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnitsInput"></a>

```typescript
public readonly maxBackendCapacityUnitsInput: number;
```

- *Type:* number

---

##### `backupRetentionDays`<sup>Required</sup> <a name="backupRetentionDays" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.backupRetentionDays"></a>

```typescript
public readonly backupRetentionDays: number;
```

- *Type:* number

---

##### `maxBackendCapacityUnits`<sup>Required</sup> <a name="maxBackendCapacityUnits" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.maxBackendCapacityUnits"></a>

```typescript
public readonly maxBackendCapacityUnits: number;
```

- *Type:* number

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3AppPreviewEnvironmentBackendDatabase;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase">Amplifygen3AppPreviewEnvironmentBackendDatabase</a>

---


### Amplifygen3AppPreviewEnvironmentBackendOutputReference <a name="Amplifygen3AppPreviewEnvironmentBackendOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

new amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putDatabase` <a name="putDatabase" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.putDatabase"></a>

```typescript
public putDatabase(value: Amplifygen3AppPreviewEnvironmentBackendDatabase): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.putDatabase.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase">Amplifygen3AppPreviewEnvironmentBackendDatabase</a>

---

##### `putDatabaseLogConfig` <a name="putDatabaseLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.putDatabaseLogConfig"></a>

```typescript
public putDatabaseLogConfig(value: Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.putDatabaseLogConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig</a>

---

##### `resetAuth` <a name="resetAuth" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.resetAuth"></a>

```typescript
public resetAuth(): void
```

##### `resetDatabase` <a name="resetDatabase" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.resetDatabase"></a>

```typescript
public resetDatabase(): void
```

##### `resetDatabaseLogConfig` <a name="resetDatabaseLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.resetDatabaseLogConfig"></a>

```typescript
public resetDatabaseLogConfig(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.database">database</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference">Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.databaseLogConfig">databaseLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.authInput">authInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.databaseInput">databaseInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase">Amplifygen3AppPreviewEnvironmentBackendDatabase</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.databaseLogConfigInput">databaseLogConfigInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.auth">auth</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend">Amplifygen3AppPreviewEnvironmentBackend</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `database`<sup>Required</sup> <a name="database" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.database"></a>

```typescript
public readonly database: Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference">Amplifygen3AppPreviewEnvironmentBackendDatabaseOutputReference</a>

---

##### `databaseLogConfig`<sup>Required</sup> <a name="databaseLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.databaseLogConfig"></a>

```typescript
public readonly databaseLogConfig: Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference</a>

---

##### `authInput`<sup>Optional</sup> <a name="authInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.authInput"></a>

```typescript
public readonly authInput: string;
```

- *Type:* string

---

##### `databaseInput`<sup>Optional</sup> <a name="databaseInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.databaseInput"></a>

```typescript
public readonly databaseInput: IResolvable | Amplifygen3AppPreviewEnvironmentBackendDatabase;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabase">Amplifygen3AppPreviewEnvironmentBackendDatabase</a>

---

##### `databaseLogConfigInput`<sup>Optional</sup> <a name="databaseLogConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.databaseLogConfigInput"></a>

```typescript
public readonly databaseLogConfigInput: IResolvable | Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig">Amplifygen3AppPreviewEnvironmentBackendDatabaseLogConfig</a>

---

##### `auth`<sup>Required</sup> <a name="auth" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.auth"></a>

```typescript
public readonly auth: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3AppPreviewEnvironmentBackend;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend">Amplifygen3AppPreviewEnvironmentBackend</a>

---


### Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList <a name="Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

new amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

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

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.get"></a>

```typescript
public get(index: number): Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3AppPreviewEnvironmentEnvironmentVariables[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a>[]

---


### Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference <a name="Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

new amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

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

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetComment` <a name="resetComment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetComment"></a>

```typescript
public resetComment(): void
```

##### `resetKey` <a name="resetKey" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetKey"></a>

```typescript
public resetKey(): void
```

##### `resetScope` <a name="resetScope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetScope"></a>

```typescript
public resetScope(): void
```

##### `resetType` <a name="resetType" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetType"></a>

```typescript
public resetType(): void
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.resetValue"></a>

```typescript
public resetValue(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.commentInput">commentInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.keyInput">keyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.scopeInput">scopeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.typeInput">typeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.valueInput">valueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.comment">comment</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.key">key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.scope">scope</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.type">type</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.value">value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `commentInput`<sup>Optional</sup> <a name="commentInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.commentInput"></a>

```typescript
public readonly commentInput: string;
```

- *Type:* string

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.keyInput"></a>

```typescript
public readonly keyInput: string;
```

- *Type:* string

---

##### `scopeInput`<sup>Optional</sup> <a name="scopeInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.scopeInput"></a>

```typescript
public readonly scopeInput: string;
```

- *Type:* string

---

##### `typeInput`<sup>Optional</sup> <a name="typeInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.typeInput"></a>

```typescript
public readonly typeInput: string;
```

- *Type:* string

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.valueInput"></a>

```typescript
public readonly valueInput: string;
```

- *Type:* string

---

##### `comment`<sup>Required</sup> <a name="comment" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.comment"></a>

```typescript
public readonly comment: string;
```

- *Type:* string

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.scope"></a>

```typescript
public readonly scope: string;
```

- *Type:* string

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.type"></a>

```typescript
public readonly type: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3AppPreviewEnvironmentEnvironmentVariables;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a>

---


### Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

new amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putPresetConfig` <a name="putPresetConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.putPresetConfig"></a>

```typescript
public putPresetConfig(value: Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.putPresetConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig</a>

---

##### `resetPresetConfig` <a name="resetPresetConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.resetPresetConfig"></a>

```typescript
public resetPresetConfig(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.presetConfig">presetConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.presetConfigInput">presetConfigInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `presetConfig`<sup>Required</sup> <a name="presetConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.presetConfig"></a>

```typescript
public readonly presetConfig: Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference</a>

---

##### `presetConfigInput`<sup>Optional</sup> <a name="presetConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.presetConfigInput"></a>

```typescript
public readonly presetConfigInput: IResolvable | Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3AppPreviewEnvironmentGradualRolloutConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfig</a>

---


### Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

new amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetPreset` <a name="resetPreset" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.resetPreset"></a>

```typescript
public resetPreset(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.presetInput">presetInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.preset">preset</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `presetInput`<sup>Optional</sup> <a name="presetInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.presetInput"></a>

```typescript
public readonly presetInput: string;
```

- *Type:* string

---

##### `preset`<sup>Required</sup> <a name="preset" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.preset"></a>

```typescript
public readonly preset: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigPresetConfig</a>

---


### Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

new amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetBuildNetworkConnectorArn` <a name="resetBuildNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.resetBuildNetworkConnectorArn"></a>

```typescript
public resetBuildNetworkConnectorArn(): void
```

##### `resetComputeNetworkConnectorArn` <a name="resetComputeNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.resetComputeNetworkConnectorArn"></a>

```typescript
public resetComputeNetworkConnectorArn(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArnInput">buildNetworkConnectorArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArnInput">computeNetworkConnectorArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArn">buildNetworkConnectorArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArn">computeNetworkConnectorArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig">Amplifygen3AppPreviewEnvironmentNetworkConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `buildNetworkConnectorArnInput`<sup>Optional</sup> <a name="buildNetworkConnectorArnInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArnInput"></a>

```typescript
public readonly buildNetworkConnectorArnInput: string;
```

- *Type:* string

---

##### `computeNetworkConnectorArnInput`<sup>Optional</sup> <a name="computeNetworkConnectorArnInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArnInput"></a>

```typescript
public readonly computeNetworkConnectorArnInput: string;
```

- *Type:* string

---

##### `buildNetworkConnectorArn`<sup>Required</sup> <a name="buildNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.buildNetworkConnectorArn"></a>

```typescript
public readonly buildNetworkConnectorArn: string;
```

- *Type:* string

---

##### `computeNetworkConnectorArn`<sup>Required</sup> <a name="computeNetworkConnectorArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.computeNetworkConnectorArn"></a>

```typescript
public readonly computeNetworkConnectorArn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3AppPreviewEnvironmentNetworkConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig">Amplifygen3AppPreviewEnvironmentNetworkConfig</a>

---


### Amplifygen3AppPreviewEnvironmentOutputReference <a name="Amplifygen3AppPreviewEnvironmentOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

new amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putBackend` <a name="putBackend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putBackend"></a>

```typescript
public putBackend(value: Amplifygen3AppPreviewEnvironmentBackend): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putBackend.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend">Amplifygen3AppPreviewEnvironmentBackend</a>

---

##### `putEnvironmentVariables` <a name="putEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putEnvironmentVariables"></a>

```typescript
public putEnvironmentVariables(value: IResolvable | Amplifygen3AppPreviewEnvironmentEnvironmentVariables[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putEnvironmentVariables.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a>[]

---

##### `putGradualRolloutConfig` <a name="putGradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putGradualRolloutConfig"></a>

```typescript
public putGradualRolloutConfig(value: Amplifygen3AppPreviewEnvironmentGradualRolloutConfig): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putGradualRolloutConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfig</a>

---

##### `putNetworkConfig` <a name="putNetworkConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putNetworkConfig"></a>

```typescript
public putNetworkConfig(value: Amplifygen3AppPreviewEnvironmentNetworkConfig): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putNetworkConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig">Amplifygen3AppPreviewEnvironmentNetworkConfig</a>

---

##### `putSourceConfig` <a name="putSourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putSourceConfig"></a>

```typescript
public putSourceConfig(value: Amplifygen3AppPreviewEnvironmentSourceConfig): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putSourceConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig">Amplifygen3AppPreviewEnvironmentSourceConfig</a>

---

##### `putWafLogConfigs` <a name="putWafLogConfigs" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putWafLogConfigs"></a>

```typescript
public putWafLogConfigs(value: IResolvable | Amplifygen3AppPreviewEnvironmentWafLogConfigs[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putWafLogConfigs.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a>[]

---

##### `putWeb` <a name="putWeb" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putWeb"></a>

```typescript
public putWeb(value: Amplifygen3AppPreviewEnvironmentWeb): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.putWeb.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb">Amplifygen3AppPreviewEnvironmentWeb</a>

---

##### `resetBackend` <a name="resetBackend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetBackend"></a>

```typescript
public resetBackend(): void
```

##### `resetEnvironmentRolePermissionMode` <a name="resetEnvironmentRolePermissionMode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetEnvironmentRolePermissionMode"></a>

```typescript
public resetEnvironmentRolePermissionMode(): void
```

##### `resetEnvironmentVariables` <a name="resetEnvironmentVariables" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetEnvironmentVariables"></a>

```typescript
public resetEnvironmentVariables(): void
```

##### `resetGradualRolloutConfig` <a name="resetGradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetGradualRolloutConfig"></a>

```typescript
public resetGradualRolloutConfig(): void
```

##### `resetNetworkConfig` <a name="resetNetworkConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetNetworkConfig"></a>

```typescript
public resetNetworkConfig(): void
```

##### `resetSourceConfig` <a name="resetSourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetSourceConfig"></a>

```typescript
public resetSourceConfig(): void
```

##### `resetWafLogConfigs` <a name="resetWafLogConfigs" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetWafLogConfigs"></a>

```typescript
public resetWafLogConfigs(): void
```

##### `resetWeb` <a name="resetWeb" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.resetWeb"></a>

```typescript
public resetWeb(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.backend">backend</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference">Amplifygen3AppPreviewEnvironmentBackendOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.createdAt">createdAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentArn">environmentArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentName">environmentName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentVariables">environmentVariables</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList">Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.gradualRolloutConfig">gradualRolloutConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.networkConfig">networkConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference">Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.sourceConfig">sourceConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference">Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.wafLogConfigs">wafLogConfigs</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList">Amplifygen3AppPreviewEnvironmentWafLogConfigsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.web">web</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference">Amplifygen3AppPreviewEnvironmentWebOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.backendInput">backendInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend">Amplifygen3AppPreviewEnvironmentBackend</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentRoleArnInput">environmentRoleArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentRolePermissionModeInput">environmentRolePermissionModeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentVariablesInput">environmentVariablesInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.gradualRolloutConfigInput">gradualRolloutConfigInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.networkConfigInput">networkConfigInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig">Amplifygen3AppPreviewEnvironmentNetworkConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.sourceConfigInput">sourceConfigInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig">Amplifygen3AppPreviewEnvironmentSourceConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.wafLogConfigsInput">wafLogConfigsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.webInput">webInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb">Amplifygen3AppPreviewEnvironmentWeb</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentRoleArn">environmentRoleArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentRolePermissionMode">environmentRolePermissionMode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment">Amplifygen3AppPreviewEnvironment</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `backend`<sup>Required</sup> <a name="backend" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.backend"></a>

```typescript
public readonly backend: Amplifygen3AppPreviewEnvironmentBackendOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackendOutputReference">Amplifygen3AppPreviewEnvironmentBackendOutputReference</a>

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.createdAt"></a>

```typescript
public readonly createdAt: string;
```

- *Type:* string

---

##### `environmentArn`<sup>Required</sup> <a name="environmentArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentArn"></a>

```typescript
public readonly environmentArn: string;
```

- *Type:* string

---

##### `environmentName`<sup>Required</sup> <a name="environmentName" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentName"></a>

```typescript
public readonly environmentName: string;
```

- *Type:* string

---

##### `environmentVariables`<sup>Required</sup> <a name="environmentVariables" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentVariables"></a>

```typescript
public readonly environmentVariables: Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList">Amplifygen3AppPreviewEnvironmentEnvironmentVariablesList</a>

---

##### `gradualRolloutConfig`<sup>Required</sup> <a name="gradualRolloutConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.gradualRolloutConfig"></a>

```typescript
public readonly gradualRolloutConfig: Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference">Amplifygen3AppPreviewEnvironmentGradualRolloutConfigOutputReference</a>

---

##### `networkConfig`<sup>Required</sup> <a name="networkConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.networkConfig"></a>

```typescript
public readonly networkConfig: Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference">Amplifygen3AppPreviewEnvironmentNetworkConfigOutputReference</a>

---

##### `sourceConfig`<sup>Required</sup> <a name="sourceConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.sourceConfig"></a>

```typescript
public readonly sourceConfig: Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference">Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference</a>

---

##### `wafLogConfigs`<sup>Required</sup> <a name="wafLogConfigs" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.wafLogConfigs"></a>

```typescript
public readonly wafLogConfigs: Amplifygen3AppPreviewEnvironmentWafLogConfigsList;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList">Amplifygen3AppPreviewEnvironmentWafLogConfigsList</a>

---

##### `web`<sup>Required</sup> <a name="web" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.web"></a>

```typescript
public readonly web: Amplifygen3AppPreviewEnvironmentWebOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference">Amplifygen3AppPreviewEnvironmentWebOutputReference</a>

---

##### `backendInput`<sup>Optional</sup> <a name="backendInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.backendInput"></a>

```typescript
public readonly backendInput: IResolvable | Amplifygen3AppPreviewEnvironmentBackend;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentBackend">Amplifygen3AppPreviewEnvironmentBackend</a>

---

##### `environmentRoleArnInput`<sup>Optional</sup> <a name="environmentRoleArnInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentRoleArnInput"></a>

```typescript
public readonly environmentRoleArnInput: string;
```

- *Type:* string

---

##### `environmentRolePermissionModeInput`<sup>Optional</sup> <a name="environmentRolePermissionModeInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentRolePermissionModeInput"></a>

```typescript
public readonly environmentRolePermissionModeInput: string;
```

- *Type:* string

---

##### `environmentVariablesInput`<sup>Optional</sup> <a name="environmentVariablesInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentVariablesInput"></a>

```typescript
public readonly environmentVariablesInput: IResolvable | Amplifygen3AppPreviewEnvironmentEnvironmentVariables[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentEnvironmentVariables">Amplifygen3AppPreviewEnvironmentEnvironmentVariables</a>[]

---

##### `gradualRolloutConfigInput`<sup>Optional</sup> <a name="gradualRolloutConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.gradualRolloutConfigInput"></a>

```typescript
public readonly gradualRolloutConfigInput: IResolvable | Amplifygen3AppPreviewEnvironmentGradualRolloutConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentGradualRolloutConfig">Amplifygen3AppPreviewEnvironmentGradualRolloutConfig</a>

---

##### `networkConfigInput`<sup>Optional</sup> <a name="networkConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.networkConfigInput"></a>

```typescript
public readonly networkConfigInput: IResolvable | Amplifygen3AppPreviewEnvironmentNetworkConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentNetworkConfig">Amplifygen3AppPreviewEnvironmentNetworkConfig</a>

---

##### `sourceConfigInput`<sup>Optional</sup> <a name="sourceConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.sourceConfigInput"></a>

```typescript
public readonly sourceConfigInput: IResolvable | Amplifygen3AppPreviewEnvironmentSourceConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig">Amplifygen3AppPreviewEnvironmentSourceConfig</a>

---

##### `wafLogConfigsInput`<sup>Optional</sup> <a name="wafLogConfigsInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.wafLogConfigsInput"></a>

```typescript
public readonly wafLogConfigsInput: IResolvable | Amplifygen3AppPreviewEnvironmentWafLogConfigs[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a>[]

---

##### `webInput`<sup>Optional</sup> <a name="webInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.webInput"></a>

```typescript
public readonly webInput: IResolvable | Amplifygen3AppPreviewEnvironmentWeb;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb">Amplifygen3AppPreviewEnvironmentWeb</a>

---

##### `environmentRoleArn`<sup>Required</sup> <a name="environmentRoleArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentRoleArn"></a>

```typescript
public readonly environmentRoleArn: string;
```

- *Type:* string

---

##### `environmentRolePermissionMode`<sup>Required</sup> <a name="environmentRolePermissionMode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.environmentRolePermissionMode"></a>

```typescript
public readonly environmentRolePermissionMode: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3AppPreviewEnvironment;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironment">Amplifygen3AppPreviewEnvironment</a>

---


### Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference <a name="Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

new amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetBranchMatchPatterns` <a name="resetBranchMatchPatterns" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.resetBranchMatchPatterns"></a>

```typescript
public resetBranchMatchPatterns(): void
```

##### `resetDeploymentTriggerEvents` <a name="resetDeploymentTriggerEvents" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.resetDeploymentTriggerEvents"></a>

```typescript
public resetDeploymentTriggerEvents(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatternsInput">branchMatchPatternsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEventsInput">deploymentTriggerEventsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatterns">branchMatchPatterns</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEvents">deploymentTriggerEvents</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource">Amplifygen3AppPreviewEnvironmentSourceConfigGitSource</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `branchMatchPatternsInput`<sup>Optional</sup> <a name="branchMatchPatternsInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatternsInput"></a>

```typescript
public readonly branchMatchPatternsInput: string[];
```

- *Type:* string[]

---

##### `deploymentTriggerEventsInput`<sup>Optional</sup> <a name="deploymentTriggerEventsInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEventsInput"></a>

```typescript
public readonly deploymentTriggerEventsInput: string[];
```

- *Type:* string[]

---

##### `branchMatchPatterns`<sup>Required</sup> <a name="branchMatchPatterns" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.branchMatchPatterns"></a>

```typescript
public readonly branchMatchPatterns: string[];
```

- *Type:* string[]

---

##### `deploymentTriggerEvents`<sup>Required</sup> <a name="deploymentTriggerEvents" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.deploymentTriggerEvents"></a>

```typescript
public readonly deploymentTriggerEvents: string[];
```

- *Type:* string[]

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3AppPreviewEnvironmentSourceConfigGitSource;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource">Amplifygen3AppPreviewEnvironmentSourceConfigGitSource</a>

---


### Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

new amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putGitSource` <a name="putGitSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.putGitSource"></a>

```typescript
public putGitSource(value: Amplifygen3AppPreviewEnvironmentSourceConfigGitSource): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.putGitSource.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource">Amplifygen3AppPreviewEnvironmentSourceConfigGitSource</a>

---

##### `resetGitSource` <a name="resetGitSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.resetGitSource"></a>

```typescript
public resetGitSource(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.gitSource">gitSource</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference">Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.gitSourceInput">gitSourceInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource">Amplifygen3AppPreviewEnvironmentSourceConfigGitSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig">Amplifygen3AppPreviewEnvironmentSourceConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `gitSource`<sup>Required</sup> <a name="gitSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.gitSource"></a>

```typescript
public readonly gitSource: Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference">Amplifygen3AppPreviewEnvironmentSourceConfigGitSourceOutputReference</a>

---

##### `gitSourceInput`<sup>Optional</sup> <a name="gitSourceInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.gitSourceInput"></a>

```typescript
public readonly gitSourceInput: IResolvable | Amplifygen3AppPreviewEnvironmentSourceConfigGitSource;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigGitSource">Amplifygen3AppPreviewEnvironmentSourceConfigGitSource</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3AppPreviewEnvironmentSourceConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentSourceConfig">Amplifygen3AppPreviewEnvironmentSourceConfig</a>

---


### Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

new amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetLogGroupArn` <a name="resetLogGroupArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetLogGroupArn"></a>

```typescript
public resetLogGroupArn(): void
```

##### `resetSamplingRate` <a name="resetSamplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetSamplingRate"></a>

```typescript
public resetSamplingRate(): void
```

##### `resetScope` <a name="resetScope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetScope"></a>

```typescript
public resetScope(): void
```

##### `resetStatus` <a name="resetStatus" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.resetStatus"></a>

```typescript
public resetStatus(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArnInput">logGroupArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRateInput">samplingRateInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scopeInput">scopeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.statusInput">statusInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArn">logGroupArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRate">samplingRate</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scope">scope</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.status">status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `logGroupArnInput`<sup>Optional</sup> <a name="logGroupArnInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArnInput"></a>

```typescript
public readonly logGroupArnInput: string;
```

- *Type:* string

---

##### `samplingRateInput`<sup>Optional</sup> <a name="samplingRateInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRateInput"></a>

```typescript
public readonly samplingRateInput: number;
```

- *Type:* number

---

##### `scopeInput`<sup>Optional</sup> <a name="scopeInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scopeInput"></a>

```typescript
public readonly scopeInput: string;
```

- *Type:* string

---

##### `statusInput`<sup>Optional</sup> <a name="statusInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.statusInput"></a>

```typescript
public readonly statusInput: string;
```

- *Type:* string

---

##### `logGroupArn`<sup>Required</sup> <a name="logGroupArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```typescript
public readonly logGroupArn: string;
```

- *Type:* string

---

##### `samplingRate`<sup>Required</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.scope"></a>

```typescript
public readonly scope: string;
```

- *Type:* string

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig</a>

---


### Amplifygen3AppPreviewEnvironmentWafLogConfigsList <a name="Amplifygen3AppPreviewEnvironmentWafLogConfigsList" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

new amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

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

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.get"></a>

```typescript
public get(index: number): Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3AppPreviewEnvironmentWafLogConfigs[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a>[]

---


### Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference <a name="Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

new amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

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

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putCloudwatchLogsConfig` <a name="putCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.putCloudwatchLogsConfig"></a>

```typescript
public putCloudwatchLogsConfig(value: Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.putCloudwatchLogsConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig</a>

---

##### `putS3Config` <a name="putS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.putS3Config"></a>

```typescript
public putS3Config(value: Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.putS3Config.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config</a>

---

##### `resetCloudwatchLogsConfig` <a name="resetCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.resetCloudwatchLogsConfig"></a>

```typescript
public resetCloudwatchLogsConfig(): void
```

##### `resetS3Config` <a name="resetS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.resetS3Config"></a>

```typescript
public resetS3Config(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfig">cloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.s3Config">s3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfigInput">cloudwatchLogsConfigInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.s3ConfigInput">s3ConfigInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `cloudwatchLogsConfig`<sup>Required</sup> <a name="cloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfig"></a>

```typescript
public readonly cloudwatchLogsConfig: Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigOutputReference</a>

---

##### `s3Config`<sup>Required</sup> <a name="s3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.s3Config"></a>

```typescript
public readonly s3Config: Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference</a>

---

##### `cloudwatchLogsConfigInput`<sup>Optional</sup> <a name="cloudwatchLogsConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.cloudwatchLogsConfigInput"></a>

```typescript
public readonly cloudwatchLogsConfigInput: IResolvable | Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfig</a>

---

##### `s3ConfigInput`<sup>Optional</sup> <a name="s3ConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.s3ConfigInput"></a>

```typescript
public readonly s3ConfigInput: IResolvable | Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3AppPreviewEnvironmentWafLogConfigs;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigs">Amplifygen3AppPreviewEnvironmentWafLogConfigs</a>

---


### Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

new amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetBucketArn` <a name="resetBucketArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resetBucketArn"></a>

```typescript
public resetBucketArn(): void
```

##### `resetSamplingRate` <a name="resetSamplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resetSamplingRate"></a>

```typescript
public resetSamplingRate(): void
```

##### `resetScope` <a name="resetScope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resetScope"></a>

```typescript
public resetScope(): void
```

##### `resetStatus` <a name="resetStatus" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.resetStatus"></a>

```typescript
public resetStatus(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArnInput">bucketArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRateInput">samplingRateInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.scopeInput">scopeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.statusInput">statusInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArn">bucketArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRate">samplingRate</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.scope">scope</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.status">status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `bucketArnInput`<sup>Optional</sup> <a name="bucketArnInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArnInput"></a>

```typescript
public readonly bucketArnInput: string;
```

- *Type:* string

---

##### `samplingRateInput`<sup>Optional</sup> <a name="samplingRateInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRateInput"></a>

```typescript
public readonly samplingRateInput: number;
```

- *Type:* number

---

##### `scopeInput`<sup>Optional</sup> <a name="scopeInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.scopeInput"></a>

```typescript
public readonly scopeInput: string;
```

- *Type:* string

---

##### `statusInput`<sup>Optional</sup> <a name="statusInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.statusInput"></a>

```typescript
public readonly statusInput: string;
```

- *Type:* string

---

##### `bucketArn`<sup>Required</sup> <a name="bucketArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.bucketArn"></a>

```typescript
public readonly bucketArn: string;
```

- *Type:* string

---

##### `samplingRate`<sup>Required</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.scope"></a>

```typescript
public readonly scope: string;
```

- *Type:* string

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3ConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config">Amplifygen3AppPreviewEnvironmentWafLogConfigsS3Config</a>

---


### Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

new amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetSamplingRate` <a name="resetSamplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resetSamplingRate"></a>

```typescript
public resetSamplingRate(): void
```

##### `resetStatus` <a name="resetStatus" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.resetStatus"></a>

```typescript
public resetStatus(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn">logGroupArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRateInput">samplingRateInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.statusInput">statusInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate">samplingRate</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.status">status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `logGroupArn`<sup>Required</sup> <a name="logGroupArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.logGroupArn"></a>

```typescript
public readonly logGroupArn: string;
```

- *Type:* string

---

##### `samplingRateInput`<sup>Optional</sup> <a name="samplingRateInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRateInput"></a>

```typescript
public readonly samplingRateInput: number;
```

- *Type:* number

---

##### `statusInput`<sup>Optional</sup> <a name="statusInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.statusInput"></a>

```typescript
public readonly statusInput: string;
```

- *Type:* string

---

##### `samplingRate`<sup>Required</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

---


### Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

new amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putCloudwatchLogsConfig` <a name="putCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.putCloudwatchLogsConfig"></a>

```typescript
public putCloudwatchLogsConfig(value: Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.putCloudwatchLogsConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

---

##### `putS3Config` <a name="putS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.putS3Config"></a>

```typescript
public putS3Config(value: Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.putS3Config.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config</a>

---

##### `resetCloudwatchLogsConfig` <a name="resetCloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.resetCloudwatchLogsConfig"></a>

```typescript
public resetCloudwatchLogsConfig(): void
```

##### `resetS3Config` <a name="resetS3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.resetS3Config"></a>

```typescript
public resetS3Config(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfig">cloudwatchLogsConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.s3Config">s3Config</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfigInput">cloudwatchLogsConfigInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.s3ConfigInput">s3ConfigInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `cloudwatchLogsConfig`<sup>Required</sup> <a name="cloudwatchLogsConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfig"></a>

```typescript
public readonly cloudwatchLogsConfig: Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigOutputReference</a>

---

##### `s3Config`<sup>Required</sup> <a name="s3Config" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.s3Config"></a>

```typescript
public readonly s3Config: Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference</a>

---

##### `cloudwatchLogsConfigInput`<sup>Optional</sup> <a name="cloudwatchLogsConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.cloudwatchLogsConfigInput"></a>

```typescript
public readonly cloudwatchLogsConfigInput: IResolvable | Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfig</a>

---

##### `s3ConfigInput`<sup>Optional</sup> <a name="s3ConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.s3ConfigInput"></a>

```typescript
public readonly s3ConfigInput: IResolvable | Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3AppPreviewEnvironmentWebAccessLogConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfig</a>

---


### Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

new amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetBucketArn` <a name="resetBucketArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resetBucketArn"></a>

```typescript
public resetBucketArn(): void
```

##### `resetSamplingRate` <a name="resetSamplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resetSamplingRate"></a>

```typescript
public resetSamplingRate(): void
```

##### `resetStatus` <a name="resetStatus" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.resetStatus"></a>

```typescript
public resetStatus(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArnInput">bucketArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRateInput">samplingRateInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.statusInput">statusInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArn">bucketArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRate">samplingRate</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.status">status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `bucketArnInput`<sup>Optional</sup> <a name="bucketArnInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArnInput"></a>

```typescript
public readonly bucketArnInput: string;
```

- *Type:* string

---

##### `samplingRateInput`<sup>Optional</sup> <a name="samplingRateInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRateInput"></a>

```typescript
public readonly samplingRateInput: number;
```

- *Type:* number

---

##### `statusInput`<sup>Optional</sup> <a name="statusInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.statusInput"></a>

```typescript
public readonly statusInput: string;
```

- *Type:* string

---

##### `bucketArn`<sup>Required</sup> <a name="bucketArn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.bucketArn"></a>

```typescript
public readonly bucketArn: string;
```

- *Type:* string

---

##### `samplingRate`<sup>Required</sup> <a name="samplingRate" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.samplingRate"></a>

```typescript
public readonly samplingRate: number;
```

- *Type:* number

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3ConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigS3Config</a>

---


### Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

new amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetRoutingMode` <a name="resetRoutingMode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.resetRoutingMode"></a>

```typescript
public resetRoutingMode(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.routingModeInput">routingModeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.routingMode">routingMode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `routingModeInput`<sup>Optional</sup> <a name="routingModeInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.routingModeInput"></a>

```typescript
public readonly routingModeInput: string;
```

- *Type:* string

---

##### `routingMode`<sup>Required</sup> <a name="routingMode" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.routingMode"></a>

```typescript
public readonly routingMode: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig</a>

---


### Amplifygen3AppPreviewEnvironmentWebOutputReference <a name="Amplifygen3AppPreviewEnvironmentWebOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

new amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putAccessLogConfig` <a name="putAccessLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putAccessLogConfig"></a>

```typescript
public putAccessLogConfig(value: Amplifygen3AppPreviewEnvironmentWebAccessLogConfig): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putAccessLogConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfig</a>

---

##### `putEnvironmentAliasConfig` <a name="putEnvironmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putEnvironmentAliasConfig"></a>

```typescript
public putEnvironmentAliasConfig(value: Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putEnvironmentAliasConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig</a>

---

##### `putSkewProtectionConfig` <a name="putSkewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putSkewProtectionConfig"></a>

```typescript
public putSkewProtectionConfig(value: Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.putSkewProtectionConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig</a>

---

##### `resetAccessLogConfig` <a name="resetAccessLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.resetAccessLogConfig"></a>

```typescript
public resetAccessLogConfig(): void
```

##### `resetEnvironmentAliasConfig` <a name="resetEnvironmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.resetEnvironmentAliasConfig"></a>

```typescript
public resetEnvironmentAliasConfig(): void
```

##### `resetSkewProtectionConfig` <a name="resetSkewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.resetSkewProtectionConfig"></a>

```typescript
public resetSkewProtectionConfig(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.accessLogConfig">accessLogConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.environmentAliasConfig">environmentAliasConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.skewProtectionConfig">skewProtectionConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.accessLogConfigInput">accessLogConfigInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.environmentAliasConfigInput">environmentAliasConfigInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.skewProtectionConfigInput">skewProtectionConfigInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb">Amplifygen3AppPreviewEnvironmentWeb</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `accessLogConfig`<sup>Required</sup> <a name="accessLogConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.accessLogConfig"></a>

```typescript
public readonly accessLogConfig: Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebAccessLogConfigOutputReference</a>

---

##### `environmentAliasConfig`<sup>Required</sup> <a name="environmentAliasConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.environmentAliasConfig"></a>

```typescript
public readonly environmentAliasConfig: Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfigOutputReference</a>

---

##### `skewProtectionConfig`<sup>Required</sup> <a name="skewProtectionConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.skewProtectionConfig"></a>

```typescript
public readonly skewProtectionConfig: Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference</a>

---

##### `accessLogConfigInput`<sup>Optional</sup> <a name="accessLogConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.accessLogConfigInput"></a>

```typescript
public readonly accessLogConfigInput: IResolvable | Amplifygen3AppPreviewEnvironmentWebAccessLogConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebAccessLogConfig">Amplifygen3AppPreviewEnvironmentWebAccessLogConfig</a>

---

##### `environmentAliasConfigInput`<sup>Optional</sup> <a name="environmentAliasConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.environmentAliasConfigInput"></a>

```typescript
public readonly environmentAliasConfigInput: IResolvable | Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig">Amplifygen3AppPreviewEnvironmentWebEnvironmentAliasConfig</a>

---

##### `skewProtectionConfigInput`<sup>Optional</sup> <a name="skewProtectionConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.skewProtectionConfigInput"></a>

```typescript
public readonly skewProtectionConfigInput: IResolvable | Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3AppPreviewEnvironmentWeb;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWeb">Amplifygen3AppPreviewEnvironmentWeb</a>

---


### Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference <a name="Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

new amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetCookieMaxAgeSeconds` <a name="resetCookieMaxAgeSeconds" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.resetCookieMaxAgeSeconds"></a>

```typescript
public resetCookieMaxAgeSeconds(): void
```

##### `resetStatus` <a name="resetStatus" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.resetStatus"></a>

```typescript
public resetStatus(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSecondsInput">cookieMaxAgeSecondsInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.statusInput">statusInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSeconds">cookieMaxAgeSeconds</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.status">status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `cookieMaxAgeSecondsInput`<sup>Optional</sup> <a name="cookieMaxAgeSecondsInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSecondsInput"></a>

```typescript
public readonly cookieMaxAgeSecondsInput: number;
```

- *Type:* number

---

##### `statusInput`<sup>Optional</sup> <a name="statusInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.statusInput"></a>

```typescript
public readonly statusInput: string;
```

- *Type:* string

---

##### `cookieMaxAgeSeconds`<sup>Required</sup> <a name="cookieMaxAgeSeconds" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.cookieMaxAgeSeconds"></a>

```typescript
public readonly cookieMaxAgeSeconds: number;
```

- *Type:* number

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.status"></a>

```typescript
public readonly status: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig">Amplifygen3AppPreviewEnvironmentWebSkewProtectionConfig</a>

---


### Amplifygen3AppSourceConfigGitHubSourceOutputReference <a name="Amplifygen3AppSourceConfigGitHubSourceOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

new amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetProductionBranch` <a name="resetProductionBranch" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.resetProductionBranch"></a>

```typescript
public resetProductionBranch(): void
```

##### `resetRepositoryUrl` <a name="resetRepositoryUrl" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.resetRepositoryUrl"></a>

```typescript
public resetRepositoryUrl(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.productionBranchInput">productionBranchInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.repositoryUrlInput">repositoryUrlInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.productionBranch">productionBranch</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.repositoryUrl">repositoryUrl</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource">Amplifygen3AppSourceConfigGitHubSource</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `productionBranchInput`<sup>Optional</sup> <a name="productionBranchInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.productionBranchInput"></a>

```typescript
public readonly productionBranchInput: string;
```

- *Type:* string

---

##### `repositoryUrlInput`<sup>Optional</sup> <a name="repositoryUrlInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.repositoryUrlInput"></a>

```typescript
public readonly repositoryUrlInput: string;
```

- *Type:* string

---

##### `productionBranch`<sup>Required</sup> <a name="productionBranch" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.productionBranch"></a>

```typescript
public readonly productionBranch: string;
```

- *Type:* string

---

##### `repositoryUrl`<sup>Required</sup> <a name="repositoryUrl" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.repositoryUrl"></a>

```typescript
public readonly repositoryUrl: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3AppSourceConfigGitHubSource;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource">Amplifygen3AppSourceConfigGitHubSource</a>

---


### Amplifygen3AppSourceConfigGitLabSourceOutputReference <a name="Amplifygen3AppSourceConfigGitLabSourceOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

new amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetOwner` <a name="resetOwner" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.resetOwner"></a>

```typescript
public resetOwner(): void
```

##### `resetProductionBranch` <a name="resetProductionBranch" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.resetProductionBranch"></a>

```typescript
public resetProductionBranch(): void
```

##### `resetRepositoryUrl` <a name="resetRepositoryUrl" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.resetRepositoryUrl"></a>

```typescript
public resetRepositoryUrl(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.ownerInput">ownerInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.productionBranchInput">productionBranchInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.repositoryUrlInput">repositoryUrlInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.owner">owner</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.productionBranch">productionBranch</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.repositoryUrl">repositoryUrl</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource">Amplifygen3AppSourceConfigGitLabSource</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `ownerInput`<sup>Optional</sup> <a name="ownerInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.ownerInput"></a>

```typescript
public readonly ownerInput: string;
```

- *Type:* string

---

##### `productionBranchInput`<sup>Optional</sup> <a name="productionBranchInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.productionBranchInput"></a>

```typescript
public readonly productionBranchInput: string;
```

- *Type:* string

---

##### `repositoryUrlInput`<sup>Optional</sup> <a name="repositoryUrlInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.repositoryUrlInput"></a>

```typescript
public readonly repositoryUrlInput: string;
```

- *Type:* string

---

##### `owner`<sup>Required</sup> <a name="owner" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.owner"></a>

```typescript
public readonly owner: string;
```

- *Type:* string

---

##### `productionBranch`<sup>Required</sup> <a name="productionBranch" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.productionBranch"></a>

```typescript
public readonly productionBranch: string;
```

- *Type:* string

---

##### `repositoryUrl`<sup>Required</sup> <a name="repositoryUrl" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.repositoryUrl"></a>

```typescript
public readonly repositoryUrl: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3AppSourceConfigGitLabSource;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource">Amplifygen3AppSourceConfigGitLabSource</a>

---


### Amplifygen3AppSourceConfigOutputReference <a name="Amplifygen3AppSourceConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

new amplifygen3App.Amplifygen3AppSourceConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putGitHubSource` <a name="putGitHubSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.putGitHubSource"></a>

```typescript
public putGitHubSource(value: Amplifygen3AppSourceConfigGitHubSource): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.putGitHubSource.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource">Amplifygen3AppSourceConfigGitHubSource</a>

---

##### `putGitLabSource` <a name="putGitLabSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.putGitLabSource"></a>

```typescript
public putGitLabSource(value: Amplifygen3AppSourceConfigGitLabSource): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.putGitLabSource.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource">Amplifygen3AppSourceConfigGitLabSource</a>

---

##### `resetGitHubSource` <a name="resetGitHubSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.resetGitHubSource"></a>

```typescript
public resetGitHubSource(): void
```

##### `resetGitLabSource` <a name="resetGitLabSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.resetGitLabSource"></a>

```typescript
public resetGitLabSource(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.gitHubSource">gitHubSource</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference">Amplifygen3AppSourceConfigGitHubSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.gitLabSource">gitLabSource</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference">Amplifygen3AppSourceConfigGitLabSourceOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.gitHubSourceInput">gitHubSourceInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource">Amplifygen3AppSourceConfigGitHubSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.gitLabSourceInput">gitLabSourceInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource">Amplifygen3AppSourceConfigGitLabSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig">Amplifygen3AppSourceConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `gitHubSource`<sup>Required</sup> <a name="gitHubSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.gitHubSource"></a>

```typescript
public readonly gitHubSource: Amplifygen3AppSourceConfigGitHubSourceOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSourceOutputReference">Amplifygen3AppSourceConfigGitHubSourceOutputReference</a>

---

##### `gitLabSource`<sup>Required</sup> <a name="gitLabSource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.gitLabSource"></a>

```typescript
public readonly gitLabSource: Amplifygen3AppSourceConfigGitLabSourceOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSourceOutputReference">Amplifygen3AppSourceConfigGitLabSourceOutputReference</a>

---

##### `gitHubSourceInput`<sup>Optional</sup> <a name="gitHubSourceInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.gitHubSourceInput"></a>

```typescript
public readonly gitHubSourceInput: IResolvable | Amplifygen3AppSourceConfigGitHubSource;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitHubSource">Amplifygen3AppSourceConfigGitHubSource</a>

---

##### `gitLabSourceInput`<sup>Optional</sup> <a name="gitLabSourceInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.gitLabSourceInput"></a>

```typescript
public readonly gitLabSourceInput: IResolvable | Amplifygen3AppSourceConfigGitLabSource;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigGitLabSource">Amplifygen3AppSourceConfigGitLabSource</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3AppSourceConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppSourceConfig">Amplifygen3AppSourceConfig</a>

---


### Amplifygen3AppTagsList <a name="Amplifygen3AppTagsList" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

new amplifygen3App.Amplifygen3AppTagsList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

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

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.get"></a>

```typescript
public get(index: number): Amplifygen3AppTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3AppTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>[]

---


### Amplifygen3AppTagsOutputReference <a name="Amplifygen3AppTagsOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

new amplifygen3App.Amplifygen3AppTagsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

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

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetKey` <a name="resetKey" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.resetKey"></a>

```typescript
public resetKey(): void
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.resetValue"></a>

```typescript
public resetValue(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.keyInput">keyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.valueInput">valueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.key">key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.value">value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.keyInput"></a>

```typescript
public readonly keyInput: string;
```

- *Type:* string

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.valueInput"></a>

```typescript
public readonly valueInput: string;
```

- *Type:* string

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTagsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3AppTags;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppTags">Amplifygen3AppTags</a>

---


### Amplifygen3AppWebBuildConfigOutputReference <a name="Amplifygen3AppWebBuildConfigOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

new amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetBuildCommand` <a name="resetBuildCommand" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resetBuildCommand"></a>

```typescript
public resetBuildCommand(): void
```

##### `resetInstallCommand` <a name="resetInstallCommand" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resetInstallCommand"></a>

```typescript
public resetInstallCommand(): void
```

##### `resetOutputDirectory` <a name="resetOutputDirectory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resetOutputDirectory"></a>

```typescript
public resetOutputDirectory(): void
```

##### `resetRootDirectory` <a name="resetRootDirectory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.resetRootDirectory"></a>

```typescript
public resetRootDirectory(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.buildCommandInput">buildCommandInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.installCommandInput">installCommandInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.outputDirectoryInput">outputDirectoryInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.rootDirectoryInput">rootDirectoryInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.buildCommand">buildCommand</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.installCommand">installCommand</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.outputDirectory">outputDirectory</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.rootDirectory">rootDirectory</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig">Amplifygen3AppWebBuildConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `buildCommandInput`<sup>Optional</sup> <a name="buildCommandInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.buildCommandInput"></a>

```typescript
public readonly buildCommandInput: string;
```

- *Type:* string

---

##### `installCommandInput`<sup>Optional</sup> <a name="installCommandInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.installCommandInput"></a>

```typescript
public readonly installCommandInput: string;
```

- *Type:* string

---

##### `outputDirectoryInput`<sup>Optional</sup> <a name="outputDirectoryInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.outputDirectoryInput"></a>

```typescript
public readonly outputDirectoryInput: string;
```

- *Type:* string

---

##### `rootDirectoryInput`<sup>Optional</sup> <a name="rootDirectoryInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.rootDirectoryInput"></a>

```typescript
public readonly rootDirectoryInput: string;
```

- *Type:* string

---

##### `buildCommand`<sup>Required</sup> <a name="buildCommand" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.buildCommand"></a>

```typescript
public readonly buildCommand: string;
```

- *Type:* string

---

##### `installCommand`<sup>Required</sup> <a name="installCommand" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.installCommand"></a>

```typescript
public readonly installCommand: string;
```

- *Type:* string

---

##### `outputDirectory`<sup>Required</sup> <a name="outputDirectory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.outputDirectory"></a>

```typescript
public readonly outputDirectory: string;
```

- *Type:* string

---

##### `rootDirectory`<sup>Required</sup> <a name="rootDirectory" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.rootDirectory"></a>

```typescript
public readonly rootDirectory: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3AppWebBuildConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig">Amplifygen3AppWebBuildConfig</a>

---


### Amplifygen3AppWebOutputReference <a name="Amplifygen3AppWebOutputReference" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.Initializer"></a>

```typescript
import { amplifygen3App } from '@cdktn/provider-awscc'

new amplifygen3App.Amplifygen3AppWebOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putBuildConfig` <a name="putBuildConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.putBuildConfig"></a>

```typescript
public putBuildConfig(value: Amplifygen3AppWebBuildConfig): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.putBuildConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig">Amplifygen3AppWebBuildConfig</a>

---

##### `resetBuildConfig` <a name="resetBuildConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.resetBuildConfig"></a>

```typescript
public resetBuildConfig(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.buildConfig">buildConfig</a></code> | <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference">Amplifygen3AppWebBuildConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.buildConfigInput">buildConfigInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig">Amplifygen3AppWebBuildConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb">Amplifygen3AppWeb</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `buildConfig`<sup>Required</sup> <a name="buildConfig" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.buildConfig"></a>

```typescript
public readonly buildConfig: Amplifygen3AppWebBuildConfigOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfigOutputReference">Amplifygen3AppWebBuildConfigOutputReference</a>

---

##### `buildConfigInput`<sup>Optional</sup> <a name="buildConfigInput" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.buildConfigInput"></a>

```typescript
public readonly buildConfigInput: IResolvable | Amplifygen3AppWebBuildConfig;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebBuildConfig">Amplifygen3AppWebBuildConfig</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWebOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | Amplifygen3AppWeb;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.amplifygen3App.Amplifygen3AppWeb">Amplifygen3AppWeb</a>

---



