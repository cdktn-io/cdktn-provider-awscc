# `cloudextensionsProfileEntry` Submodule <a name="`cloudextensionsProfileEntry` Submodule" id="@cdktn/provider-awscc.cloudextensionsProfileEntry"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### CloudextensionsProfileEntry <a name="CloudextensionsProfileEntry" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry | awscc_cloudextensions_profile_entry}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

new cloudextensionsProfileEntry.CloudextensionsProfileEntry(scope: Construct, id: string, config: CloudextensionsProfileEntryConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig">CloudextensionsProfileEntryConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig">CloudextensionsProfileEntryConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putInterfaces">putInterfaces</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putTags">putTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putVersionPolicy">putVersionPolicy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetApprove">resetApprove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetDescription">resetDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetExecutionRole">resetExecutionRole</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetInterfaces">resetInterfaces</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetName">resetName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetSettings">resetSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetTags">resetTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetVersionPolicy">resetVersionPolicy</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putInterfaces` <a name="putInterfaces" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putInterfaces"></a>

```typescript
public putInterfaces(value: IResolvable | CloudextensionsProfileEntryInterfaces[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putInterfaces.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>[]

---

##### `putTags` <a name="putTags" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putTags"></a>

```typescript
public putTags(value: IResolvable | CloudextensionsProfileEntryTags[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putTags.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>[]

---

##### `putVersionPolicy` <a name="putVersionPolicy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putVersionPolicy"></a>

```typescript
public putVersionPolicy(value: CloudextensionsProfileEntryVersionPolicy): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.putVersionPolicy.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy">CloudextensionsProfileEntryVersionPolicy</a>

---

##### `resetApprove` <a name="resetApprove" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetApprove"></a>

```typescript
public resetApprove(): void
```

##### `resetDescription` <a name="resetDescription" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetDescription"></a>

```typescript
public resetDescription(): void
```

##### `resetExecutionRole` <a name="resetExecutionRole" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetExecutionRole"></a>

```typescript
public resetExecutionRole(): void
```

##### `resetInterfaces` <a name="resetInterfaces" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetInterfaces"></a>

```typescript
public resetInterfaces(): void
```

##### `resetName` <a name="resetName" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetName"></a>

```typescript
public resetName(): void
```

##### `resetSettings` <a name="resetSettings" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetSettings"></a>

```typescript
public resetSettings(): void
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetTags"></a>

```typescript
public resetTags(): void
```

##### `resetVersionPolicy` <a name="resetVersionPolicy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.resetVersionPolicy"></a>

```typescript
public resetVersionPolicy(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a CloudextensionsProfileEntry resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isConstruct"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

cloudextensionsProfileEntry.CloudextensionsProfileEntry.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isTerraformElement"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

cloudextensionsProfileEntry.CloudextensionsProfileEntry.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isTerraformResource"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

cloudextensionsProfileEntry.CloudextensionsProfileEntry.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.generateConfigForImport"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

cloudextensionsProfileEntry.CloudextensionsProfileEntry.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a CloudextensionsProfileEntry resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the CloudextensionsProfileEntry to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing CloudextensionsProfileEntry that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the CloudextensionsProfileEntry to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.approved">approved</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap">CloudextensionsProfileEntryApprovedMap</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.arn">arn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.effectiveSettings">effectiveSettings</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.extensionDisplayName">extensionDisplayName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.inherited">inherited</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference">CloudextensionsProfileEntryInheritedOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.interfaces">interfaces</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList">CloudextensionsProfileEntryInterfacesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.latestVersion">latestVersion</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.profileEntryId">profileEntryId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.profileName">profileName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.resolvedVersion">resolvedVersion</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList">CloudextensionsProfileEntryTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.versionPolicy">versionPolicy</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference">CloudextensionsProfileEntryVersionPolicyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.approveInput">approveInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.descriptionInput">descriptionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.executionRoleInput">executionRoleInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.extensionIdInput">extensionIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.interfacesInput">interfacesInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.profileIdInput">profileIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.settingsInput">settingsInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.tagsInput">tagsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.versionPolicyInput">versionPolicyInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy">CloudextensionsProfileEntryVersionPolicy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.approve">approve</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.description">description</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.executionRole">executionRole</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.extensionId">extensionId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.profileId">profileId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.settings">settings</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `approved`<sup>Required</sup> <a name="approved" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.approved"></a>

```typescript
public readonly approved: CloudextensionsProfileEntryApprovedMap;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap">CloudextensionsProfileEntryApprovedMap</a>

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.arn"></a>

```typescript
public readonly arn: string;
```

- *Type:* string

---

##### `effectiveSettings`<sup>Required</sup> <a name="effectiveSettings" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.effectiveSettings"></a>

```typescript
public readonly effectiveSettings: string;
```

- *Type:* string

---

##### `extensionDisplayName`<sup>Required</sup> <a name="extensionDisplayName" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.extensionDisplayName"></a>

```typescript
public readonly extensionDisplayName: string;
```

- *Type:* string

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `inherited`<sup>Required</sup> <a name="inherited" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.inherited"></a>

```typescript
public readonly inherited: CloudextensionsProfileEntryInheritedOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference">CloudextensionsProfileEntryInheritedOutputReference</a>

---

##### `interfaces`<sup>Required</sup> <a name="interfaces" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.interfaces"></a>

```typescript
public readonly interfaces: CloudextensionsProfileEntryInterfacesList;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList">CloudextensionsProfileEntryInterfacesList</a>

---

##### `latestVersion`<sup>Required</sup> <a name="latestVersion" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.latestVersion"></a>

```typescript
public readonly latestVersion: string;
```

- *Type:* string

---

##### `profileEntryId`<sup>Required</sup> <a name="profileEntryId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.profileEntryId"></a>

```typescript
public readonly profileEntryId: string;
```

- *Type:* string

---

##### `profileName`<sup>Required</sup> <a name="profileName" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.profileName"></a>

```typescript
public readonly profileName: string;
```

- *Type:* string

---

##### `resolvedVersion`<sup>Required</sup> <a name="resolvedVersion" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.resolvedVersion"></a>

```typescript
public readonly resolvedVersion: string;
```

- *Type:* string

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.tags"></a>

```typescript
public readonly tags: CloudextensionsProfileEntryTagsList;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList">CloudextensionsProfileEntryTagsList</a>

---

##### `versionPolicy`<sup>Required</sup> <a name="versionPolicy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.versionPolicy"></a>

```typescript
public readonly versionPolicy: CloudextensionsProfileEntryVersionPolicyOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference">CloudextensionsProfileEntryVersionPolicyOutputReference</a>

---

##### `approveInput`<sup>Optional</sup> <a name="approveInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.approveInput"></a>

```typescript
public readonly approveInput: string[];
```

- *Type:* string[]

---

##### `descriptionInput`<sup>Optional</sup> <a name="descriptionInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.descriptionInput"></a>

```typescript
public readonly descriptionInput: string;
```

- *Type:* string

---

##### `executionRoleInput`<sup>Optional</sup> <a name="executionRoleInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.executionRoleInput"></a>

```typescript
public readonly executionRoleInput: string;
```

- *Type:* string

---

##### `extensionIdInput`<sup>Optional</sup> <a name="extensionIdInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.extensionIdInput"></a>

```typescript
public readonly extensionIdInput: string;
```

- *Type:* string

---

##### `interfacesInput`<sup>Optional</sup> <a name="interfacesInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.interfacesInput"></a>

```typescript
public readonly interfacesInput: IResolvable | CloudextensionsProfileEntryInterfaces[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>[]

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `profileIdInput`<sup>Optional</sup> <a name="profileIdInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.profileIdInput"></a>

```typescript
public readonly profileIdInput: string;
```

- *Type:* string

---

##### `settingsInput`<sup>Optional</sup> <a name="settingsInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.settingsInput"></a>

```typescript
public readonly settingsInput: string;
```

- *Type:* string

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.tagsInput"></a>

```typescript
public readonly tagsInput: IResolvable | CloudextensionsProfileEntryTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>[]

---

##### `versionPolicyInput`<sup>Optional</sup> <a name="versionPolicyInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.versionPolicyInput"></a>

```typescript
public readonly versionPolicyInput: IResolvable | CloudextensionsProfileEntryVersionPolicy;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy">CloudextensionsProfileEntryVersionPolicy</a>

---

##### `approve`<sup>Required</sup> <a name="approve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.approve"></a>

```typescript
public readonly approve: string[];
```

- *Type:* string[]

---

##### `description`<sup>Required</sup> <a name="description" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.description"></a>

```typescript
public readonly description: string;
```

- *Type:* string

---

##### `executionRole`<sup>Required</sup> <a name="executionRole" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.executionRole"></a>

```typescript
public readonly executionRole: string;
```

- *Type:* string

---

##### `extensionId`<sup>Required</sup> <a name="extensionId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.extensionId"></a>

```typescript
public readonly extensionId: string;
```

- *Type:* string

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `profileId`<sup>Required</sup> <a name="profileId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.profileId"></a>

```typescript
public readonly profileId: string;
```

- *Type:* string

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.settings"></a>

```typescript
public readonly settings: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntry.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### CloudextensionsProfileEntryApproved <a name="CloudextensionsProfileEntryApproved" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApproved"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApproved.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

const cloudextensionsProfileEntryApproved: cloudextensionsProfileEntry.CloudextensionsProfileEntryApproved = { ... }
```


### CloudextensionsProfileEntryApprovedAws <a name="CloudextensionsProfileEntryApprovedAws" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAws"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAws.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

const cloudextensionsProfileEntryApprovedAws: cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAws = { ... }
```


### CloudextensionsProfileEntryApprovedExec <a name="CloudextensionsProfileEntryApprovedExec" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExec"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExec.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

const cloudextensionsProfileEntryApprovedExec: cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExec = { ... }
```


### CloudextensionsProfileEntryApprovedFilesystem <a name="CloudextensionsProfileEntryApprovedFilesystem" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystem"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystem.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

const cloudextensionsProfileEntryApprovedFilesystem: cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystem = { ... }
```


### CloudextensionsProfileEntryConfig <a name="CloudextensionsProfileEntryConfig" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

const cloudextensionsProfileEntryConfig: cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.extensionId">extensionId</a></code> | <code>string</code> | The identifier of the extension this entry references, in the form namespace:name, such as aws:parameterstore. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.profileId">profileId</a></code> | <code>string</code> | The identifier of the profile this entry belongs to. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.approve">approve</a></code> | <code>string[]</code> | The capability paths to approve. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.description">description</a></code> | <code>string</code> | A description of the entry. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.executionRole">executionRole</a></code> | <code>string</code> | The IAM role the extension assumes when calling AWS services. When omitted, the entry uses the profile default. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.interfaces">interfaces</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>[]</code> | Options for the interfaces the extension declares, one item per interface id. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.name">name</a></code> | <code>string</code> | The name of the entry, unique within its profile. Defaults to the name of the extension. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.settings">settings</a></code> | <code>string</code> | The setting values to use for this extension, as free-form JSON. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.tags">tags</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>[]</code> | Tags to assign to the profile entry. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.versionPolicy">versionPolicy</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy">CloudextensionsProfileEntryVersionPolicy</a></code> | Controls which extension version this entry tracks and how it adopts new releases. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `extensionId`<sup>Required</sup> <a name="extensionId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.extensionId"></a>

```typescript
public readonly extensionId: string;
```

- *Type:* string

The identifier of the extension this entry references, in the form namespace:name, such as aws:parameterstore.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#extension_id | CloudextensionsProfileEntry#extension_id}

---

##### `profileId`<sup>Required</sup> <a name="profileId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.profileId"></a>

```typescript
public readonly profileId: string;
```

- *Type:* string

The identifier of the profile this entry belongs to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#profile_id | CloudextensionsProfileEntry#profile_id}

---

##### `approve`<sup>Optional</sup> <a name="approve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.approve"></a>

```typescript
public readonly approve: string[];
```

- *Type:* string[]

The capability paths to approve.

Each must name a capability the extension declares, and every required capability must be approved. The list replaces any earlier approvals.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#approve | CloudextensionsProfileEntry#approve}

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.description"></a>

```typescript
public readonly description: string;
```

- *Type:* string

A description of the entry.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#description | CloudextensionsProfileEntry#description}

---

##### `executionRole`<sup>Optional</sup> <a name="executionRole" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.executionRole"></a>

```typescript
public readonly executionRole: string;
```

- *Type:* string

The IAM role the extension assumes when calling AWS services. When omitted, the entry uses the profile default.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#execution_role | CloudextensionsProfileEntry#execution_role}

---

##### `interfaces`<sup>Optional</sup> <a name="interfaces" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.interfaces"></a>

```typescript
public readonly interfaces: IResolvable | CloudextensionsProfileEntryInterfaces[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>[]

Options for the interfaces the extension declares, one item per interface id.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#interfaces | CloudextensionsProfileEntry#interfaces}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

The name of the entry, unique within its profile. Defaults to the name of the extension.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#name | CloudextensionsProfileEntry#name}

---

##### `settings`<sup>Optional</sup> <a name="settings" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.settings"></a>

```typescript
public readonly settings: string;
```

- *Type:* string

The setting values to use for this extension, as free-form JSON.

Keys are the extension's setting ids and the values are validated against the extension's settings definitions. Not returned by the service; see EffectiveSettings.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#settings | CloudextensionsProfileEntry#settings}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.tags"></a>

```typescript
public readonly tags: IResolvable | CloudextensionsProfileEntryTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>[]

Tags to assign to the profile entry.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#tags | CloudextensionsProfileEntry#tags}

---

##### `versionPolicy`<sup>Optional</sup> <a name="versionPolicy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryConfig.property.versionPolicy"></a>

```typescript
public readonly versionPolicy: CloudextensionsProfileEntryVersionPolicy;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy">CloudextensionsProfileEntryVersionPolicy</a>

Controls which extension version this entry tracks and how it adopts new releases.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#version_policy | CloudextensionsProfileEntry#version_policy}

---

### CloudextensionsProfileEntryInherited <a name="CloudextensionsProfileEntryInherited" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInherited"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInherited.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

const cloudextensionsProfileEntryInherited: cloudextensionsProfileEntry.CloudextensionsProfileEntryInherited = { ... }
```


### CloudextensionsProfileEntryInheritedInterfaceDefaults <a name="CloudextensionsProfileEntryInheritedInterfaceDefaults" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaults"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaults.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

const cloudextensionsProfileEntryInheritedInterfaceDefaults: cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaults = { ... }
```


### CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp <a name="CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

const cloudextensionsProfileEntryInheritedInterfaceDefaultsHttp: cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp = { ... }
```


### CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication <a name="CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

const cloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication: cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication = { ... }
```


### CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey <a name="CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

const cloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey: cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey = { ... }
```


### CloudextensionsProfileEntryInterfaces <a name="CloudextensionsProfileEntryInterfaces" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

const cloudextensionsProfileEntryInterfaces: cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces.property.http">http</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp">CloudextensionsProfileEntryInterfacesHttp</a></code> | Options for an HTTP interface. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces.property.interfaceId">interfaceId</a></code> | <code>string</code> | The id of an interface the extension declares. |

---

##### `http`<sup>Optional</sup> <a name="http" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces.property.http"></a>

```typescript
public readonly http: CloudextensionsProfileEntryInterfacesHttp;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp">CloudextensionsProfileEntryInterfacesHttp</a>

Options for an HTTP interface.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#http | CloudextensionsProfileEntry#http}

---

##### `interfaceId`<sup>Optional</sup> <a name="interfaceId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces.property.interfaceId"></a>

```typescript
public readonly interfaceId: string;
```

- *Type:* string

The id of an interface the extension declares.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#interface_id | CloudextensionsProfileEntry#interface_id}

---

### CloudextensionsProfileEntryInterfacesHttp <a name="CloudextensionsProfileEntryInterfacesHttp" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

const cloudextensionsProfileEntryInterfacesHttp: cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication">CloudextensionsProfileEntryInterfacesHttpAuthentication</a></code> | How clients authenticate to the interface. When omitted, the interface uses the profile default. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp.property.basePath">basePath</a></code> | <code>string</code> | The base path the service serves the interface under, one path segment without a slash. |

---

##### `authentication`<sup>Optional</sup> <a name="authentication" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp.property.authentication"></a>

```typescript
public readonly authentication: CloudextensionsProfileEntryInterfacesHttpAuthentication;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication">CloudextensionsProfileEntryInterfacesHttpAuthentication</a>

How clients authenticate to the interface. When omitted, the interface uses the profile default.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#authentication | CloudextensionsProfileEntry#authentication}

---

##### `basePath`<sup>Optional</sup> <a name="basePath" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp.property.basePath"></a>

```typescript
public readonly basePath: string;
```

- *Type:* string

The base path the service serves the interface under, one path segment without a slash.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#base_path | CloudextensionsProfileEntry#base_path}

---

### CloudextensionsProfileEntryInterfacesHttpAuthentication <a name="CloudextensionsProfileEntryInterfacesHttpAuthentication" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

const cloudextensionsProfileEntryInterfacesHttpAuthentication: cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication.property.extensionKey">extensionKey</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey</a></code> | Clients sign their requests with SigV4 using a key the service issues for the interface. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication.property.none">none</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether clients may interact with the extension interface without authenticating. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication.property.runtimeCredentials">runtimeCredentials</a></code> | <code>string</code> | Clients sign their requests with SigV4 using the AWS credentials the runtime holds. |

---

##### `extensionKey`<sup>Optional</sup> <a name="extensionKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication.property.extensionKey"></a>

```typescript
public readonly extensionKey: CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey</a>

Clients sign their requests with SigV4 using a key the service issues for the interface.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#extension_key | CloudextensionsProfileEntry#extension_key}

---

##### `none`<sup>Optional</sup> <a name="none" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication.property.none"></a>

```typescript
public readonly none: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether clients may interact with the extension interface without authenticating.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#none | CloudextensionsProfileEntry#none}

---

##### `runtimeCredentials`<sup>Optional</sup> <a name="runtimeCredentials" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication.property.runtimeCredentials"></a>

```typescript
public readonly runtimeCredentials: string;
```

- *Type:* string

Clients sign their requests with SigV4 using the AWS credentials the runtime holds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#runtime_credentials | CloudextensionsProfileEntry#runtime_credentials}

---

### CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey <a name="CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

const cloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey: cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey.property.accessKeyId">accessKeyId</a></code> | <code>string</code> | The service-generated access key id. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey.property.secretKey">secretKey</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey</a></code> | The secret key, supplied inline or by reference to a Secrets Manager secret. |

---

##### `accessKeyId`<sup>Optional</sup> <a name="accessKeyId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey.property.accessKeyId"></a>

```typescript
public readonly accessKeyId: string;
```

- *Type:* string

The service-generated access key id.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#access_key_id | CloudextensionsProfileEntry#access_key_id}

---

##### `secretKey`<sup>Optional</sup> <a name="secretKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey.property.secretKey"></a>

```typescript
public readonly secretKey: CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey</a>

The secret key, supplied inline or by reference to a Secrets Manager secret.

Omit it to have the service generate one.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#secret_key | CloudextensionsProfileEntry#secret_key}

---

### CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey <a name="CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

const cloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey: cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey.property.literal">literal</a></code> | <code>string</code> | The secret key value supplied inline. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey.property.reference">reference</a></code> | <code>string</code> | The ARN of a Secrets Manager secret holding the secret key. |

---

##### `literal`<sup>Optional</sup> <a name="literal" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey.property.literal"></a>

```typescript
public readonly literal: string;
```

- *Type:* string

The secret key value supplied inline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#literal | CloudextensionsProfileEntry#literal}

---

##### `reference`<sup>Optional</sup> <a name="reference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey.property.reference"></a>

```typescript
public readonly reference: string;
```

- *Type:* string

The ARN of a Secrets Manager secret holding the secret key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#reference | CloudextensionsProfileEntry#reference}

---

### CloudextensionsProfileEntryTags <a name="CloudextensionsProfileEntryTags" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

const cloudextensionsProfileEntryTags: cloudextensionsProfileEntry.CloudextensionsProfileEntryTags = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags.property.key">key</a></code> | <code>string</code> | The key of the tag. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags.property.value">value</a></code> | <code>string</code> | The value of the tag. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

The key of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#key | CloudextensionsProfileEntry#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

The value of the tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#value | CloudextensionsProfileEntry#value}

---

### CloudextensionsProfileEntryVersionPolicy <a name="CloudextensionsProfileEntryVersionPolicy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

const cloudextensionsProfileEntryVersionPolicy: cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy.property.updateStrategy">updateStrategy</a></code> | <code>string</code> | The update strategy to use when a new extension version is available. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy.property.versionSelector">versionSelector</a></code> | <code>string</code> | An optional version selector that constrains which extension versions are eligible. |

---

##### `updateStrategy`<sup>Optional</sup> <a name="updateStrategy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy.property.updateStrategy"></a>

```typescript
public readonly updateStrategy: string;
```

- *Type:* string

The update strategy to use when a new extension version is available.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#update_strategy | CloudextensionsProfileEntry#update_strategy}

---

##### `versionSelector`<sup>Optional</sup> <a name="versionSelector" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy.property.versionSelector"></a>

```typescript
public readonly versionSelector: string;
```

- *Type:* string

An optional version selector that constrains which extension versions are eligible.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#version_selector | CloudextensionsProfileEntry#version_selector}

---

## Classes <a name="Classes" id="Classes"></a>

### CloudextensionsProfileEntryApprovedAwsOutputReference <a name="CloudextensionsProfileEntryApprovedAwsOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

new cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.property.services">services</a></code> | <code>cdktn.StringListMap</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAws">CloudextensionsProfileEntryApprovedAws</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `services`<sup>Required</sup> <a name="services" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.property.services"></a>

```typescript
public readonly services: StringListMap;
```

- *Type:* cdktn.StringListMap

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: CloudextensionsProfileEntryApprovedAws;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAws">CloudextensionsProfileEntryApprovedAws</a>

---


### CloudextensionsProfileEntryApprovedExecOutputReference <a name="CloudextensionsProfileEntryApprovedExecOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

new cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.args">args</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.command">command</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.timeoutInSeconds">timeoutInSeconds</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExec">CloudextensionsProfileEntryApprovedExec</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `args`<sup>Required</sup> <a name="args" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.args"></a>

```typescript
public readonly args: string[];
```

- *Type:* string[]

---

##### `command`<sup>Required</sup> <a name="command" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.command"></a>

```typescript
public readonly command: string;
```

- *Type:* string

---

##### `timeoutInSeconds`<sup>Required</sup> <a name="timeoutInSeconds" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.timeoutInSeconds"></a>

```typescript
public readonly timeoutInSeconds: number;
```

- *Type:* number

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: CloudextensionsProfileEntryApprovedExec;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExec">CloudextensionsProfileEntryApprovedExec</a>

---


### CloudextensionsProfileEntryApprovedFilesystemOutputReference <a name="CloudextensionsProfileEntryApprovedFilesystemOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

new cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.accessMode">accessMode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.createMode">createMode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.directory">directory</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.paths">paths</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystem">CloudextensionsProfileEntryApprovedFilesystem</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `accessMode`<sup>Required</sup> <a name="accessMode" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.accessMode"></a>

```typescript
public readonly accessMode: string;
```

- *Type:* string

---

##### `createMode`<sup>Required</sup> <a name="createMode" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.createMode"></a>

```typescript
public readonly createMode: string;
```

- *Type:* string

---

##### `directory`<sup>Required</sup> <a name="directory" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.directory"></a>

```typescript
public readonly directory: string;
```

- *Type:* string

---

##### `paths`<sup>Required</sup> <a name="paths" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.paths"></a>

```typescript
public readonly paths: string[];
```

- *Type:* string[]

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: CloudextensionsProfileEntryApprovedFilesystem;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystem">CloudextensionsProfileEntryApprovedFilesystem</a>

---


### CloudextensionsProfileEntryApprovedMap <a name="CloudextensionsProfileEntryApprovedMap" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

new cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.get">get</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.get"></a>

```typescript
public get(key: string): CloudextensionsProfileEntryApprovedOutputReference
```

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.get.parameter.key"></a>

- *Type:* string

the key of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedMap.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---


### CloudextensionsProfileEntryApprovedOutputReference <a name="CloudextensionsProfileEntryApprovedOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

new cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectKey: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.complexObjectKey">complexObjectKey</a></code> | <code>string</code> | the key of this item in the map. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectKey`<sup>Required</sup> <a name="complexObjectKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.Initializer.parameter.complexObjectKey"></a>

- *Type:* string

the key of this item in the map.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.aws">aws</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference">CloudextensionsProfileEntryApprovedAwsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.exec">exec</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference">CloudextensionsProfileEntryApprovedExecOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.filesystem">filesystem</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference">CloudextensionsProfileEntryApprovedFilesystemOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApproved">CloudextensionsProfileEntryApproved</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `aws`<sup>Required</sup> <a name="aws" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.aws"></a>

```typescript
public readonly aws: CloudextensionsProfileEntryApprovedAwsOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedAwsOutputReference">CloudextensionsProfileEntryApprovedAwsOutputReference</a>

---

##### `exec`<sup>Required</sup> <a name="exec" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.exec"></a>

```typescript
public readonly exec: CloudextensionsProfileEntryApprovedExecOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedExecOutputReference">CloudextensionsProfileEntryApprovedExecOutputReference</a>

---

##### `filesystem`<sup>Required</sup> <a name="filesystem" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.filesystem"></a>

```typescript
public readonly filesystem: CloudextensionsProfileEntryApprovedFilesystemOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedFilesystemOutputReference">CloudextensionsProfileEntryApprovedFilesystemOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApprovedOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: CloudextensionsProfileEntryApproved;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryApproved">CloudextensionsProfileEntryApproved</a>

---


### CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference <a name="CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

new cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.accessKeyId">accessKeyId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `accessKeyId`<sup>Required</sup> <a name="accessKeyId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.accessKeyId"></a>

```typescript
public readonly accessKeyId: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKey</a>

---


### CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference <a name="CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

new cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.extensionKey">extensionKey</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.none">none</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.runtimeCredentials">runtimeCredentials</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `extensionKey`<sup>Required</sup> <a name="extensionKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.extensionKey"></a>

```typescript
public readonly extensionKey: CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyOutputReference</a>

---

##### `none`<sup>Required</sup> <a name="none" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.none"></a>

```typescript
public readonly none: IResolvable;
```

- *Type:* cdktn.IResolvable

---

##### `runtimeCredentials`<sup>Required</sup> <a name="runtimeCredentials" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.runtimeCredentials"></a>

```typescript
public readonly runtimeCredentials: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthentication</a>

---


### CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference <a name="CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

new cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.authentication"></a>

```typescript
public readonly authentication: CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpAuthenticationOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttp</a>

---


### CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference <a name="CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

new cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.http">http</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaults">CloudextensionsProfileEntryInheritedInterfaceDefaults</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `http`<sup>Required</sup> <a name="http" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.http"></a>

```typescript
public readonly http: CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference">CloudextensionsProfileEntryInheritedInterfaceDefaultsHttpOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: CloudextensionsProfileEntryInheritedInterfaceDefaults;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaults">CloudextensionsProfileEntryInheritedInterfaceDefaults</a>

---


### CloudextensionsProfileEntryInheritedOutputReference <a name="CloudextensionsProfileEntryInheritedOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

new cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.executionRole">executionRole</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.interfaceDefaults">interfaceDefaults</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference">CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInherited">CloudextensionsProfileEntryInherited</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `executionRole`<sup>Required</sup> <a name="executionRole" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.executionRole"></a>

```typescript
public readonly executionRole: string;
```

- *Type:* string

---

##### `interfaceDefaults`<sup>Required</sup> <a name="interfaceDefaults" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.interfaceDefaults"></a>

```typescript
public readonly interfaceDefaults: CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference">CloudextensionsProfileEntryInheritedInterfaceDefaultsOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInheritedOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: CloudextensionsProfileEntryInherited;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInherited">CloudextensionsProfileEntryInherited</a>

---


### CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference <a name="CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

new cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.putSecretKey">putSecretKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resetAccessKeyId">resetAccessKeyId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resetSecretKey">resetSecretKey</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putSecretKey` <a name="putSecretKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.putSecretKey"></a>

```typescript
public putSecretKey(value: CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.putSecretKey.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey</a>

---

##### `resetAccessKeyId` <a name="resetAccessKeyId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resetAccessKeyId"></a>

```typescript
public resetAccessKeyId(): void
```

##### `resetSecretKey` <a name="resetSecretKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.resetSecretKey"></a>

```typescript
public resetSecretKey(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.secretKey">secretKey</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.accessKeyIdInput">accessKeyIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.secretKeyInput">secretKeyInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.accessKeyId">accessKeyId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `secretKey`<sup>Required</sup> <a name="secretKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.secretKey"></a>

```typescript
public readonly secretKey: CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference</a>

---

##### `accessKeyIdInput`<sup>Optional</sup> <a name="accessKeyIdInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.accessKeyIdInput"></a>

```typescript
public readonly accessKeyIdInput: string;
```

- *Type:* string

---

##### `secretKeyInput`<sup>Optional</sup> <a name="secretKeyInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.secretKeyInput"></a>

```typescript
public readonly secretKeyInput: IResolvable | CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey</a>

---

##### `accessKeyId`<sup>Required</sup> <a name="accessKeyId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.accessKeyId"></a>

```typescript
public readonly accessKeyId: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey</a>

---


### CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference <a name="CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

new cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resetLiteral">resetLiteral</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resetReference">resetReference</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetLiteral` <a name="resetLiteral" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resetLiteral"></a>

```typescript
public resetLiteral(): void
```

##### `resetReference` <a name="resetReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.resetReference"></a>

```typescript
public resetReference(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.literalInput">literalInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.referenceInput">referenceInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.literal">literal</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.reference">reference</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `literalInput`<sup>Optional</sup> <a name="literalInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.literalInput"></a>

```typescript
public readonly literalInput: string;
```

- *Type:* string

---

##### `referenceInput`<sup>Optional</sup> <a name="referenceInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.referenceInput"></a>

```typescript
public readonly referenceInput: string;
```

- *Type:* string

---

##### `literal`<sup>Required</sup> <a name="literal" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.literal"></a>

```typescript
public readonly literal: string;
```

- *Type:* string

---

##### `reference`<sup>Required</sup> <a name="reference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.reference"></a>

```typescript
public readonly reference: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKeyOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeySecretKey</a>

---


### CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference <a name="CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

new cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.putExtensionKey">putExtensionKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resetExtensionKey">resetExtensionKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resetNone">resetNone</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resetRuntimeCredentials">resetRuntimeCredentials</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putExtensionKey` <a name="putExtensionKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.putExtensionKey"></a>

```typescript
public putExtensionKey(value: CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.putExtensionKey.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey</a>

---

##### `resetExtensionKey` <a name="resetExtensionKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resetExtensionKey"></a>

```typescript
public resetExtensionKey(): void
```

##### `resetNone` <a name="resetNone" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resetNone"></a>

```typescript
public resetNone(): void
```

##### `resetRuntimeCredentials` <a name="resetRuntimeCredentials" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.resetRuntimeCredentials"></a>

```typescript
public resetRuntimeCredentials(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.extensionKey">extensionKey</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.extensionKeyInput">extensionKeyInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.noneInput">noneInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.runtimeCredentialsInput">runtimeCredentialsInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.none">none</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.runtimeCredentials">runtimeCredentials</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication">CloudextensionsProfileEntryInterfacesHttpAuthentication</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `extensionKey`<sup>Required</sup> <a name="extensionKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.extensionKey"></a>

```typescript
public readonly extensionKey: CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKeyOutputReference</a>

---

##### `extensionKeyInput`<sup>Optional</sup> <a name="extensionKeyInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.extensionKeyInput"></a>

```typescript
public readonly extensionKeyInput: IResolvable | CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey">CloudextensionsProfileEntryInterfacesHttpAuthenticationExtensionKey</a>

---

##### `noneInput`<sup>Optional</sup> <a name="noneInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.noneInput"></a>

```typescript
public readonly noneInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `runtimeCredentialsInput`<sup>Optional</sup> <a name="runtimeCredentialsInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.runtimeCredentialsInput"></a>

```typescript
public readonly runtimeCredentialsInput: string;
```

- *Type:* string

---

##### `none`<sup>Required</sup> <a name="none" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.none"></a>

```typescript
public readonly none: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `runtimeCredentials`<sup>Required</sup> <a name="runtimeCredentials" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.runtimeCredentials"></a>

```typescript
public readonly runtimeCredentials: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | CloudextensionsProfileEntryInterfacesHttpAuthentication;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication">CloudextensionsProfileEntryInterfacesHttpAuthentication</a>

---


### CloudextensionsProfileEntryInterfacesHttpOutputReference <a name="CloudextensionsProfileEntryInterfacesHttpOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

new cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.putAuthentication">putAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.resetAuthentication">resetAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.resetBasePath">resetBasePath</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putAuthentication` <a name="putAuthentication" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.putAuthentication"></a>

```typescript
public putAuthentication(value: CloudextensionsProfileEntryInterfacesHttpAuthentication): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication">CloudextensionsProfileEntryInterfacesHttpAuthentication</a>

---

##### `resetAuthentication` <a name="resetAuthentication" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.resetAuthentication"></a>

```typescript
public resetAuthentication(): void
```

##### `resetBasePath` <a name="resetBasePath" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.resetBasePath"></a>

```typescript
public resetBasePath(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference">CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.authenticationInput">authenticationInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication">CloudextensionsProfileEntryInterfacesHttpAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.basePathInput">basePathInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.basePath">basePath</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp">CloudextensionsProfileEntryInterfacesHttp</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.authentication"></a>

```typescript
public readonly authentication: CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference">CloudextensionsProfileEntryInterfacesHttpAuthenticationOutputReference</a>

---

##### `authenticationInput`<sup>Optional</sup> <a name="authenticationInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.authenticationInput"></a>

```typescript
public readonly authenticationInput: IResolvable | CloudextensionsProfileEntryInterfacesHttpAuthentication;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpAuthentication">CloudextensionsProfileEntryInterfacesHttpAuthentication</a>

---

##### `basePathInput`<sup>Optional</sup> <a name="basePathInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.basePathInput"></a>

```typescript
public readonly basePathInput: string;
```

- *Type:* string

---

##### `basePath`<sup>Required</sup> <a name="basePath" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.basePath"></a>

```typescript
public readonly basePath: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | CloudextensionsProfileEntryInterfacesHttp;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp">CloudextensionsProfileEntryInterfacesHttp</a>

---


### CloudextensionsProfileEntryInterfacesList <a name="CloudextensionsProfileEntryInterfacesList" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

new cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.get"></a>

```typescript
public get(index: number): CloudextensionsProfileEntryInterfacesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | CloudextensionsProfileEntryInterfaces[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>[]

---


### CloudextensionsProfileEntryInterfacesOutputReference <a name="CloudextensionsProfileEntryInterfacesOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

new cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.putHttp">putHttp</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.resetHttp">resetHttp</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.resetInterfaceId">resetInterfaceId</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putHttp` <a name="putHttp" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.putHttp"></a>

```typescript
public putHttp(value: CloudextensionsProfileEntryInterfacesHttp): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.putHttp.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp">CloudextensionsProfileEntryInterfacesHttp</a>

---

##### `resetHttp` <a name="resetHttp" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.resetHttp"></a>

```typescript
public resetHttp(): void
```

##### `resetInterfaceId` <a name="resetInterfaceId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.resetInterfaceId"></a>

```typescript
public resetInterfaceId(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.http">http</a></code> | <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference">CloudextensionsProfileEntryInterfacesHttpOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.httpInput">httpInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp">CloudextensionsProfileEntryInterfacesHttp</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.interfaceIdInput">interfaceIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.interfaceId">interfaceId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `http`<sup>Required</sup> <a name="http" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.http"></a>

```typescript
public readonly http: CloudextensionsProfileEntryInterfacesHttpOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttpOutputReference">CloudextensionsProfileEntryInterfacesHttpOutputReference</a>

---

##### `httpInput`<sup>Optional</sup> <a name="httpInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.httpInput"></a>

```typescript
public readonly httpInput: IResolvable | CloudextensionsProfileEntryInterfacesHttp;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesHttp">CloudextensionsProfileEntryInterfacesHttp</a>

---

##### `interfaceIdInput`<sup>Optional</sup> <a name="interfaceIdInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.interfaceIdInput"></a>

```typescript
public readonly interfaceIdInput: string;
```

- *Type:* string

---

##### `interfaceId`<sup>Required</sup> <a name="interfaceId" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.interfaceId"></a>

```typescript
public readonly interfaceId: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfacesOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | CloudextensionsProfileEntryInterfaces;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryInterfaces">CloudextensionsProfileEntryInterfaces</a>

---


### CloudextensionsProfileEntryTagsList <a name="CloudextensionsProfileEntryTagsList" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

new cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.get"></a>

```typescript
public get(index: number): CloudextensionsProfileEntryTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | CloudextensionsProfileEntryTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>[]

---


### CloudextensionsProfileEntryTagsOutputReference <a name="CloudextensionsProfileEntryTagsOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

new cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.resetKey">resetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.resetValue">resetValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetKey` <a name="resetKey" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.resetKey"></a>

```typescript
public resetKey(): void
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.resetValue"></a>

```typescript
public resetValue(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.keyInput">keyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.valueInput">valueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.key">key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.value">value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.keyInput"></a>

```typescript
public readonly keyInput: string;
```

- *Type:* string

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.valueInput"></a>

```typescript
public readonly valueInput: string;
```

- *Type:* string

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTagsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | CloudextensionsProfileEntryTags;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryTags">CloudextensionsProfileEntryTags</a>

---


### CloudextensionsProfileEntryVersionPolicyOutputReference <a name="CloudextensionsProfileEntryVersionPolicyOutputReference" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.Initializer"></a>

```typescript
import { cloudextensionsProfileEntry } from '@cdktn/provider-awscc'

new cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.resetUpdateStrategy">resetUpdateStrategy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.resetVersionSelector">resetVersionSelector</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetUpdateStrategy` <a name="resetUpdateStrategy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.resetUpdateStrategy"></a>

```typescript
public resetUpdateStrategy(): void
```

##### `resetVersionSelector` <a name="resetVersionSelector" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.resetVersionSelector"></a>

```typescript
public resetVersionSelector(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.updateStrategyInput">updateStrategyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.versionSelectorInput">versionSelectorInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.updateStrategy">updateStrategy</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.versionSelector">versionSelector</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy">CloudextensionsProfileEntryVersionPolicy</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `updateStrategyInput`<sup>Optional</sup> <a name="updateStrategyInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.updateStrategyInput"></a>

```typescript
public readonly updateStrategyInput: string;
```

- *Type:* string

---

##### `versionSelectorInput`<sup>Optional</sup> <a name="versionSelectorInput" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.versionSelectorInput"></a>

```typescript
public readonly versionSelectorInput: string;
```

- *Type:* string

---

##### `updateStrategy`<sup>Required</sup> <a name="updateStrategy" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.updateStrategy"></a>

```typescript
public readonly updateStrategy: string;
```

- *Type:* string

---

##### `versionSelector`<sup>Required</sup> <a name="versionSelector" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.versionSelector"></a>

```typescript
public readonly versionSelector: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicyOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | CloudextensionsProfileEntryVersionPolicy;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.cloudextensionsProfileEntry.CloudextensionsProfileEntryVersionPolicy">CloudextensionsProfileEntryVersionPolicy</a>

---



