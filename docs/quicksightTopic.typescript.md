# `quicksightTopic` Submodule <a name="`quicksightTopic` Submodule" id="@cdktn/provider-awscc.quicksightTopic"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### QuicksightTopic <a name="QuicksightTopic" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic | awscc_quicksight_topic}.

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopic(scope: Construct, id: string, config?: QuicksightTopicConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig">QuicksightTopicConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Optional</sup> <a name="config" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig">QuicksightTopicConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.putConfigOptions">putConfigOptions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.putCustomInstructions">putCustomInstructions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.putDataSets">putDataSets</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.putTags">putTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.resetAwsAccountId">resetAwsAccountId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.resetConfigOptions">resetConfigOptions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.resetCustomInstructions">resetCustomInstructions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.resetDataSets">resetDataSets</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.resetDescription">resetDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.resetFolderArns">resetFolderArns</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.resetName">resetName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.resetTags">resetTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.resetTopicId">resetTopicId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.resetUserExperienceVersion">resetUserExperienceVersion</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putConfigOptions` <a name="putConfigOptions" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.putConfigOptions"></a>

```typescript
public putConfigOptions(value: QuicksightTopicConfigOptions): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.putConfigOptions.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptions">QuicksightTopicConfigOptions</a>

---

##### `putCustomInstructions` <a name="putCustomInstructions" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.putCustomInstructions"></a>

```typescript
public putCustomInstructions(value: QuicksightTopicCustomInstructions): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.putCustomInstructions.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructions">QuicksightTopicCustomInstructions</a>

---

##### `putDataSets` <a name="putDataSets" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.putDataSets"></a>

```typescript
public putDataSets(value: IResolvable | QuicksightTopicDataSets[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.putDataSets.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSets">QuicksightTopicDataSets</a>[]

---

##### `putTags` <a name="putTags" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.putTags"></a>

```typescript
public putTags(value: IResolvable | QuicksightTopicTags[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.putTags.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTags">QuicksightTopicTags</a>[]

---

##### `resetAwsAccountId` <a name="resetAwsAccountId" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.resetAwsAccountId"></a>

```typescript
public resetAwsAccountId(): void
```

##### `resetConfigOptions` <a name="resetConfigOptions" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.resetConfigOptions"></a>

```typescript
public resetConfigOptions(): void
```

##### `resetCustomInstructions` <a name="resetCustomInstructions" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.resetCustomInstructions"></a>

```typescript
public resetCustomInstructions(): void
```

##### `resetDataSets` <a name="resetDataSets" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.resetDataSets"></a>

```typescript
public resetDataSets(): void
```

##### `resetDescription` <a name="resetDescription" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.resetDescription"></a>

```typescript
public resetDescription(): void
```

##### `resetFolderArns` <a name="resetFolderArns" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.resetFolderArns"></a>

```typescript
public resetFolderArns(): void
```

##### `resetName` <a name="resetName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.resetName"></a>

```typescript
public resetName(): void
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.resetTags"></a>

```typescript
public resetTags(): void
```

##### `resetTopicId` <a name="resetTopicId" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.resetTopicId"></a>

```typescript
public resetTopicId(): void
```

##### `resetUserExperienceVersion` <a name="resetUserExperienceVersion" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.resetUserExperienceVersion"></a>

```typescript
public resetUserExperienceVersion(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a QuicksightTopic resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.isConstruct"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

quicksightTopic.QuicksightTopic.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.isTerraformElement"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

quicksightTopic.QuicksightTopic.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.isTerraformResource"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

quicksightTopic.QuicksightTopic.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.generateConfigForImport"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

quicksightTopic.QuicksightTopic.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a QuicksightTopic resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the QuicksightTopic to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing QuicksightTopic that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the QuicksightTopic to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.arn">arn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.configOptions">configOptions</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference">QuicksightTopicConfigOptionsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.customInstructions">customInstructions</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference">QuicksightTopicCustomInstructionsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.dataSets">dataSets</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsList">QuicksightTopicDataSetsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsList">QuicksightTopicTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.awsAccountIdInput">awsAccountIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.configOptionsInput">configOptionsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptions">QuicksightTopicConfigOptions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.customInstructionsInput">customInstructionsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructions">QuicksightTopicCustomInstructions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.dataSetsInput">dataSetsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSets">QuicksightTopicDataSets</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.descriptionInput">descriptionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.folderArnsInput">folderArnsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.tagsInput">tagsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTags">QuicksightTopicTags</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.topicIdInput">topicIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.userExperienceVersionInput">userExperienceVersionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.awsAccountId">awsAccountId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.description">description</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.folderArns">folderArns</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.topicId">topicId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.userExperienceVersion">userExperienceVersion</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.arn"></a>

```typescript
public readonly arn: string;
```

- *Type:* string

---

##### `configOptions`<sup>Required</sup> <a name="configOptions" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.configOptions"></a>

```typescript
public readonly configOptions: QuicksightTopicConfigOptionsOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference">QuicksightTopicConfigOptionsOutputReference</a>

---

##### `customInstructions`<sup>Required</sup> <a name="customInstructions" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.customInstructions"></a>

```typescript
public readonly customInstructions: QuicksightTopicCustomInstructionsOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference">QuicksightTopicCustomInstructionsOutputReference</a>

---

##### `dataSets`<sup>Required</sup> <a name="dataSets" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.dataSets"></a>

```typescript
public readonly dataSets: QuicksightTopicDataSetsList;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsList">QuicksightTopicDataSetsList</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.tags"></a>

```typescript
public readonly tags: QuicksightTopicTagsList;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsList">QuicksightTopicTagsList</a>

---

##### `awsAccountIdInput`<sup>Optional</sup> <a name="awsAccountIdInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.awsAccountIdInput"></a>

```typescript
public readonly awsAccountIdInput: string;
```

- *Type:* string

---

##### `configOptionsInput`<sup>Optional</sup> <a name="configOptionsInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.configOptionsInput"></a>

```typescript
public readonly configOptionsInput: IResolvable | QuicksightTopicConfigOptions;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptions">QuicksightTopicConfigOptions</a>

---

##### `customInstructionsInput`<sup>Optional</sup> <a name="customInstructionsInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.customInstructionsInput"></a>

```typescript
public readonly customInstructionsInput: IResolvable | QuicksightTopicCustomInstructions;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructions">QuicksightTopicCustomInstructions</a>

---

##### `dataSetsInput`<sup>Optional</sup> <a name="dataSetsInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.dataSetsInput"></a>

```typescript
public readonly dataSetsInput: IResolvable | QuicksightTopicDataSets[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSets">QuicksightTopicDataSets</a>[]

---

##### `descriptionInput`<sup>Optional</sup> <a name="descriptionInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.descriptionInput"></a>

```typescript
public readonly descriptionInput: string;
```

- *Type:* string

---

##### `folderArnsInput`<sup>Optional</sup> <a name="folderArnsInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.folderArnsInput"></a>

```typescript
public readonly folderArnsInput: string[];
```

- *Type:* string[]

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.tagsInput"></a>

```typescript
public readonly tagsInput: IResolvable | QuicksightTopicTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTags">QuicksightTopicTags</a>[]

---

##### `topicIdInput`<sup>Optional</sup> <a name="topicIdInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.topicIdInput"></a>

```typescript
public readonly topicIdInput: string;
```

- *Type:* string

---

##### `userExperienceVersionInput`<sup>Optional</sup> <a name="userExperienceVersionInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.userExperienceVersionInput"></a>

```typescript
public readonly userExperienceVersionInput: string;
```

- *Type:* string

---

##### `awsAccountId`<sup>Required</sup> <a name="awsAccountId" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.awsAccountId"></a>

```typescript
public readonly awsAccountId: string;
```

- *Type:* string

---

##### `description`<sup>Required</sup> <a name="description" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.description"></a>

```typescript
public readonly description: string;
```

- *Type:* string

---

##### `folderArns`<sup>Required</sup> <a name="folderArns" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.folderArns"></a>

```typescript
public readonly folderArns: string[];
```

- *Type:* string[]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `topicId`<sup>Required</sup> <a name="topicId" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.topicId"></a>

```typescript
public readonly topicId: string;
```

- *Type:* string

---

##### `userExperienceVersion`<sup>Required</sup> <a name="userExperienceVersion" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.userExperienceVersion"></a>

```typescript
public readonly userExperienceVersion: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopic.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### QuicksightTopicConfig <a name="QuicksightTopicConfig" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicConfig: quicksightTopic.QuicksightTopicConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.awsAccountId">awsAccountId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#aws_account_id \| QuicksightTopic#aws_account_id}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.configOptions">configOptions</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptions">QuicksightTopicConfigOptions</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#config_options \| QuicksightTopic#config_options}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.customInstructions">customInstructions</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructions">QuicksightTopicCustomInstructions</a></code> | <p>Instructions that provide additional guidance and context for response generation.</p>. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.dataSets">dataSets</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSets">QuicksightTopicDataSets</a>[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#data_sets \| QuicksightTopic#data_sets}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.description">description</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#description \| QuicksightTopic#description}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.folderArns">folderArns</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#folder_arns \| QuicksightTopic#folder_arns}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.name">name</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#name \| QuicksightTopic#name}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.tags">tags</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTags">QuicksightTopicTags</a>[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#tags \| QuicksightTopic#tags}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.topicId">topicId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#topic_id \| QuicksightTopic#topic_id}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.userExperienceVersion">userExperienceVersion</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#user_experience_version \| QuicksightTopic#user_experience_version}. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `awsAccountId`<sup>Optional</sup> <a name="awsAccountId" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.awsAccountId"></a>

```typescript
public readonly awsAccountId: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#aws_account_id | QuicksightTopic#aws_account_id}.

---

##### `configOptions`<sup>Optional</sup> <a name="configOptions" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.configOptions"></a>

```typescript
public readonly configOptions: QuicksightTopicConfigOptions;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptions">QuicksightTopicConfigOptions</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#config_options | QuicksightTopic#config_options}.

---

##### `customInstructions`<sup>Optional</sup> <a name="customInstructions" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.customInstructions"></a>

```typescript
public readonly customInstructions: QuicksightTopicCustomInstructions;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructions">QuicksightTopicCustomInstructions</a>

<p>Instructions that provide additional guidance and context for response generation.</p>.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#custom_instructions | QuicksightTopic#custom_instructions}

---

##### `dataSets`<sup>Optional</sup> <a name="dataSets" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.dataSets"></a>

```typescript
public readonly dataSets: IResolvable | QuicksightTopicDataSets[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSets">QuicksightTopicDataSets</a>[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#data_sets | QuicksightTopic#data_sets}.

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.description"></a>

```typescript
public readonly description: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#description | QuicksightTopic#description}.

---

##### `folderArns`<sup>Optional</sup> <a name="folderArns" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.folderArns"></a>

```typescript
public readonly folderArns: string[];
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#folder_arns | QuicksightTopic#folder_arns}.

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#name | QuicksightTopic#name}.

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.tags"></a>

```typescript
public readonly tags: IResolvable | QuicksightTopicTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTags">QuicksightTopicTags</a>[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#tags | QuicksightTopic#tags}.

---

##### `topicId`<sup>Optional</sup> <a name="topicId" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.topicId"></a>

```typescript
public readonly topicId: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#topic_id | QuicksightTopic#topic_id}.

---

##### `userExperienceVersion`<sup>Optional</sup> <a name="userExperienceVersion" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfig.property.userExperienceVersion"></a>

```typescript
public readonly userExperienceVersion: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#user_experience_version | QuicksightTopic#user_experience_version}.

---

### QuicksightTopicConfigOptions <a name="QuicksightTopicConfigOptions" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptions.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicConfigOptions: quicksightTopic.QuicksightTopicConfigOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptions.property.qBusinessInsightsEnabled">qBusinessInsightsEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#q_business_insights_enabled \| QuicksightTopic#q_business_insights_enabled}. |

---

##### `qBusinessInsightsEnabled`<sup>Optional</sup> <a name="qBusinessInsightsEnabled" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptions.property.qBusinessInsightsEnabled"></a>

```typescript
public readonly qBusinessInsightsEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#q_business_insights_enabled | QuicksightTopic#q_business_insights_enabled}.

---

### QuicksightTopicCustomInstructions <a name="QuicksightTopicCustomInstructions" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructions.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicCustomInstructions: quicksightTopic.QuicksightTopicCustomInstructions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructions.property.customInstructionsString">customInstructionsString</a></code> | <code>string</code> | <p>A text field for providing additional guidance or context for response generation.</p>. |

---

##### `customInstructionsString`<sup>Optional</sup> <a name="customInstructionsString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructions.property.customInstructionsString"></a>

```typescript
public readonly customInstructionsString: string;
```

- *Type:* string

<p>A text field for providing additional guidance or context for response generation.</p>.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#custom_instructions_string | QuicksightTopic#custom_instructions_string}

---

### QuicksightTopicDataSets <a name="QuicksightTopicDataSets" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSets"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSets.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSets: quicksightTopic.QuicksightTopicDataSets = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSets.property.calculatedFields">calculatedFields</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields">QuicksightTopicDataSetsCalculatedFields</a>[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#calculated_fields \| QuicksightTopic#calculated_fields}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSets.property.columns">columns</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns">QuicksightTopicDataSetsColumns</a>[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#columns \| QuicksightTopic#columns}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSets.property.dataAggregation">dataAggregation</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregation">QuicksightTopicDataSetsDataAggregation</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#data_aggregation \| QuicksightTopic#data_aggregation}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSets.property.datasetArn">datasetArn</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#dataset_arn \| QuicksightTopic#dataset_arn}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSets.property.datasetDescription">datasetDescription</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#dataset_description \| QuicksightTopic#dataset_description}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSets.property.datasetName">datasetName</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#dataset_name \| QuicksightTopic#dataset_name}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSets.property.filters">filters</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFilters">QuicksightTopicDataSetsFilters</a>[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#filters \| QuicksightTopic#filters}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSets.property.namedEntities">namedEntities</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntities">QuicksightTopicDataSetsNamedEntities</a>[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#named_entities \| QuicksightTopic#named_entities}. |

---

##### `calculatedFields`<sup>Optional</sup> <a name="calculatedFields" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSets.property.calculatedFields"></a>

```typescript
public readonly calculatedFields: IResolvable | QuicksightTopicDataSetsCalculatedFields[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields">QuicksightTopicDataSetsCalculatedFields</a>[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#calculated_fields | QuicksightTopic#calculated_fields}.

---

##### `columns`<sup>Optional</sup> <a name="columns" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSets.property.columns"></a>

```typescript
public readonly columns: IResolvable | QuicksightTopicDataSetsColumns[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns">QuicksightTopicDataSetsColumns</a>[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#columns | QuicksightTopic#columns}.

---

##### `dataAggregation`<sup>Optional</sup> <a name="dataAggregation" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSets.property.dataAggregation"></a>

```typescript
public readonly dataAggregation: QuicksightTopicDataSetsDataAggregation;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregation">QuicksightTopicDataSetsDataAggregation</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#data_aggregation | QuicksightTopic#data_aggregation}.

---

##### `datasetArn`<sup>Optional</sup> <a name="datasetArn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSets.property.datasetArn"></a>

```typescript
public readonly datasetArn: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#dataset_arn | QuicksightTopic#dataset_arn}.

---

##### `datasetDescription`<sup>Optional</sup> <a name="datasetDescription" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSets.property.datasetDescription"></a>

```typescript
public readonly datasetDescription: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#dataset_description | QuicksightTopic#dataset_description}.

---

##### `datasetName`<sup>Optional</sup> <a name="datasetName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSets.property.datasetName"></a>

```typescript
public readonly datasetName: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#dataset_name | QuicksightTopic#dataset_name}.

---

##### `filters`<sup>Optional</sup> <a name="filters" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSets.property.filters"></a>

```typescript
public readonly filters: IResolvable | QuicksightTopicDataSetsFilters[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFilters">QuicksightTopicDataSetsFilters</a>[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#filters | QuicksightTopic#filters}.

---

##### `namedEntities`<sup>Optional</sup> <a name="namedEntities" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSets.property.namedEntities"></a>

```typescript
public readonly namedEntities: IResolvable | QuicksightTopicDataSetsNamedEntities[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntities">QuicksightTopicDataSetsNamedEntities</a>[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#named_entities | QuicksightTopic#named_entities}.

---

### QuicksightTopicDataSetsCalculatedFields <a name="QuicksightTopicDataSetsCalculatedFields" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSetsCalculatedFields: quicksightTopic.QuicksightTopicDataSetsCalculatedFields = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.aggregation">aggregation</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#aggregation \| QuicksightTopic#aggregation}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.allowedAggregations">allowedAggregations</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#allowed_aggregations \| QuicksightTopic#allowed_aggregations}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.calculatedFieldDescription">calculatedFieldDescription</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#calculated_field_description \| QuicksightTopic#calculated_field_description}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.calculatedFieldName">calculatedFieldName</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#calculated_field_name \| QuicksightTopic#calculated_field_name}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.calculatedFieldSynonyms">calculatedFieldSynonyms</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#calculated_field_synonyms \| QuicksightTopic#calculated_field_synonyms}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.cellValueSynonyms">cellValueSynonyms</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsCellValueSynonyms">QuicksightTopicDataSetsCalculatedFieldsCellValueSynonyms</a>[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#cell_value_synonyms \| QuicksightTopic#cell_value_synonyms}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.columnDataRole">columnDataRole</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#column_data_role \| QuicksightTopic#column_data_role}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.comparativeOrder">comparativeOrder</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsComparativeOrder">QuicksightTopicDataSetsCalculatedFieldsComparativeOrder</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#comparative_order \| QuicksightTopic#comparative_order}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.defaultFormatting">defaultFormatting</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormatting">QuicksightTopicDataSetsCalculatedFieldsDefaultFormatting</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#default_formatting \| QuicksightTopic#default_formatting}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.disableIndexing">disableIndexing</a></code> | <code>boolean \| cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#disable_indexing \| QuicksightTopic#disable_indexing}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.expression">expression</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#expression \| QuicksightTopic#expression}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.isIncludedInTopic">isIncludedInTopic</a></code> | <code>boolean \| cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#is_included_in_topic \| QuicksightTopic#is_included_in_topic}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.neverAggregateInFilter">neverAggregateInFilter</a></code> | <code>boolean \| cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#never_aggregate_in_filter \| QuicksightTopic#never_aggregate_in_filter}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.nonAdditive">nonAdditive</a></code> | <code>boolean \| cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#non_additive \| QuicksightTopic#non_additive}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.notAllowedAggregations">notAllowedAggregations</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#not_allowed_aggregations \| QuicksightTopic#not_allowed_aggregations}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.semanticType">semanticType</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsSemanticType">QuicksightTopicDataSetsCalculatedFieldsSemanticType</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#semantic_type \| QuicksightTopic#semantic_type}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.timeGranularity">timeGranularity</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#time_granularity \| QuicksightTopic#time_granularity}. |

---

##### `aggregation`<sup>Optional</sup> <a name="aggregation" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.aggregation"></a>

```typescript
public readonly aggregation: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#aggregation | QuicksightTopic#aggregation}.

---

##### `allowedAggregations`<sup>Optional</sup> <a name="allowedAggregations" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.allowedAggregations"></a>

```typescript
public readonly allowedAggregations: string[];
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#allowed_aggregations | QuicksightTopic#allowed_aggregations}.

---

##### `calculatedFieldDescription`<sup>Optional</sup> <a name="calculatedFieldDescription" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.calculatedFieldDescription"></a>

```typescript
public readonly calculatedFieldDescription: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#calculated_field_description | QuicksightTopic#calculated_field_description}.

---

##### `calculatedFieldName`<sup>Optional</sup> <a name="calculatedFieldName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.calculatedFieldName"></a>

```typescript
public readonly calculatedFieldName: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#calculated_field_name | QuicksightTopic#calculated_field_name}.

---

##### `calculatedFieldSynonyms`<sup>Optional</sup> <a name="calculatedFieldSynonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.calculatedFieldSynonyms"></a>

```typescript
public readonly calculatedFieldSynonyms: string[];
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#calculated_field_synonyms | QuicksightTopic#calculated_field_synonyms}.

---

##### `cellValueSynonyms`<sup>Optional</sup> <a name="cellValueSynonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.cellValueSynonyms"></a>

```typescript
public readonly cellValueSynonyms: IResolvable | QuicksightTopicDataSetsCalculatedFieldsCellValueSynonyms[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsCellValueSynonyms">QuicksightTopicDataSetsCalculatedFieldsCellValueSynonyms</a>[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#cell_value_synonyms | QuicksightTopic#cell_value_synonyms}.

---

##### `columnDataRole`<sup>Optional</sup> <a name="columnDataRole" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.columnDataRole"></a>

```typescript
public readonly columnDataRole: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#column_data_role | QuicksightTopic#column_data_role}.

---

##### `comparativeOrder`<sup>Optional</sup> <a name="comparativeOrder" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.comparativeOrder"></a>

```typescript
public readonly comparativeOrder: QuicksightTopicDataSetsCalculatedFieldsComparativeOrder;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsComparativeOrder">QuicksightTopicDataSetsCalculatedFieldsComparativeOrder</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#comparative_order | QuicksightTopic#comparative_order}.

---

##### `defaultFormatting`<sup>Optional</sup> <a name="defaultFormatting" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.defaultFormatting"></a>

```typescript
public readonly defaultFormatting: QuicksightTopicDataSetsCalculatedFieldsDefaultFormatting;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormatting">QuicksightTopicDataSetsCalculatedFieldsDefaultFormatting</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#default_formatting | QuicksightTopic#default_formatting}.

---

##### `disableIndexing`<sup>Optional</sup> <a name="disableIndexing" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.disableIndexing"></a>

```typescript
public readonly disableIndexing: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#disable_indexing | QuicksightTopic#disable_indexing}.

---

##### `expression`<sup>Optional</sup> <a name="expression" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.expression"></a>

```typescript
public readonly expression: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#expression | QuicksightTopic#expression}.

---

##### `isIncludedInTopic`<sup>Optional</sup> <a name="isIncludedInTopic" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.isIncludedInTopic"></a>

```typescript
public readonly isIncludedInTopic: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#is_included_in_topic | QuicksightTopic#is_included_in_topic}.

---

##### `neverAggregateInFilter`<sup>Optional</sup> <a name="neverAggregateInFilter" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.neverAggregateInFilter"></a>

```typescript
public readonly neverAggregateInFilter: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#never_aggregate_in_filter | QuicksightTopic#never_aggregate_in_filter}.

---

##### `nonAdditive`<sup>Optional</sup> <a name="nonAdditive" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.nonAdditive"></a>

```typescript
public readonly nonAdditive: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#non_additive | QuicksightTopic#non_additive}.

---

##### `notAllowedAggregations`<sup>Optional</sup> <a name="notAllowedAggregations" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.notAllowedAggregations"></a>

```typescript
public readonly notAllowedAggregations: string[];
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#not_allowed_aggregations | QuicksightTopic#not_allowed_aggregations}.

---

##### `semanticType`<sup>Optional</sup> <a name="semanticType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.semanticType"></a>

```typescript
public readonly semanticType: QuicksightTopicDataSetsCalculatedFieldsSemanticType;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsSemanticType">QuicksightTopicDataSetsCalculatedFieldsSemanticType</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#semantic_type | QuicksightTopic#semantic_type}.

---

##### `timeGranularity`<sup>Optional</sup> <a name="timeGranularity" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields.property.timeGranularity"></a>

```typescript
public readonly timeGranularity: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#time_granularity | QuicksightTopic#time_granularity}.

---

### QuicksightTopicDataSetsCalculatedFieldsCellValueSynonyms <a name="QuicksightTopicDataSetsCalculatedFieldsCellValueSynonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsCellValueSynonyms"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsCellValueSynonyms.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSetsCalculatedFieldsCellValueSynonyms: quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsCellValueSynonyms = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsCellValueSynonyms.property.cellValue">cellValue</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#cell_value \| QuicksightTopic#cell_value}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsCellValueSynonyms.property.synonyms">synonyms</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#synonyms \| QuicksightTopic#synonyms}. |

---

##### `cellValue`<sup>Optional</sup> <a name="cellValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsCellValueSynonyms.property.cellValue"></a>

```typescript
public readonly cellValue: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#cell_value | QuicksightTopic#cell_value}.

---

##### `synonyms`<sup>Optional</sup> <a name="synonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsCellValueSynonyms.property.synonyms"></a>

```typescript
public readonly synonyms: string[];
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#synonyms | QuicksightTopic#synonyms}.

---

### QuicksightTopicDataSetsCalculatedFieldsComparativeOrder <a name="QuicksightTopicDataSetsCalculatedFieldsComparativeOrder" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsComparativeOrder"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsComparativeOrder.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSetsCalculatedFieldsComparativeOrder: quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsComparativeOrder = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsComparativeOrder.property.specifedOrder">specifedOrder</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#specifed_order \| QuicksightTopic#specifed_order}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsComparativeOrder.property.treatUndefinedSpecifiedValues">treatUndefinedSpecifiedValues</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#treat_undefined_specified_values \| QuicksightTopic#treat_undefined_specified_values}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsComparativeOrder.property.useOrdering">useOrdering</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#use_ordering \| QuicksightTopic#use_ordering}. |

---

##### `specifedOrder`<sup>Optional</sup> <a name="specifedOrder" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsComparativeOrder.property.specifedOrder"></a>

```typescript
public readonly specifedOrder: string[];
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#specifed_order | QuicksightTopic#specifed_order}.

---

##### `treatUndefinedSpecifiedValues`<sup>Optional</sup> <a name="treatUndefinedSpecifiedValues" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsComparativeOrder.property.treatUndefinedSpecifiedValues"></a>

```typescript
public readonly treatUndefinedSpecifiedValues: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#treat_undefined_specified_values | QuicksightTopic#treat_undefined_specified_values}.

---

##### `useOrdering`<sup>Optional</sup> <a name="useOrdering" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsComparativeOrder.property.useOrdering"></a>

```typescript
public readonly useOrdering: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#use_ordering | QuicksightTopic#use_ordering}.

---

### QuicksightTopicDataSetsCalculatedFieldsDefaultFormatting <a name="QuicksightTopicDataSetsCalculatedFieldsDefaultFormatting" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormatting"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormatting.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSetsCalculatedFieldsDefaultFormatting: quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormatting = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormatting.property.displayFormat">displayFormat</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#display_format \| QuicksightTopic#display_format}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormatting.property.displayFormatOptions">displayFormatOptions</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions">QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#display_format_options \| QuicksightTopic#display_format_options}. |

---

##### `displayFormat`<sup>Optional</sup> <a name="displayFormat" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormatting.property.displayFormat"></a>

```typescript
public readonly displayFormat: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#display_format | QuicksightTopic#display_format}.

---

##### `displayFormatOptions`<sup>Optional</sup> <a name="displayFormatOptions" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormatting.property.displayFormatOptions"></a>

```typescript
public readonly displayFormatOptions: QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions">QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#display_format_options | QuicksightTopic#display_format_options}.

---

### QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions <a name="QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions: quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions.property.blankCellFormat">blankCellFormat</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#blank_cell_format \| QuicksightTopic#blank_cell_format}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions.property.currencySymbol">currencySymbol</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#currency_symbol \| QuicksightTopic#currency_symbol}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions.property.dateFormat">dateFormat</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#date_format \| QuicksightTopic#date_format}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions.property.decimalSeparator">decimalSeparator</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#decimal_separator \| QuicksightTopic#decimal_separator}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions.property.fractionDigits">fractionDigits</a></code> | <code>number</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#fraction_digits \| QuicksightTopic#fraction_digits}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions.property.groupingSeparator">groupingSeparator</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#grouping_separator \| QuicksightTopic#grouping_separator}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions.property.negativeFormat">negativeFormat</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptionsNegativeFormat">QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptionsNegativeFormat</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#negative_format \| QuicksightTopic#negative_format}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions.property.prefix">prefix</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#prefix \| QuicksightTopic#prefix}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions.property.suffix">suffix</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#suffix \| QuicksightTopic#suffix}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions.property.unitScaler">unitScaler</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#unit_scaler \| QuicksightTopic#unit_scaler}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions.property.useBlankCellFormat">useBlankCellFormat</a></code> | <code>boolean \| cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#use_blank_cell_format \| QuicksightTopic#use_blank_cell_format}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions.property.useGrouping">useGrouping</a></code> | <code>boolean \| cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#use_grouping \| QuicksightTopic#use_grouping}. |

---

##### `blankCellFormat`<sup>Optional</sup> <a name="blankCellFormat" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions.property.blankCellFormat"></a>

```typescript
public readonly blankCellFormat: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#blank_cell_format | QuicksightTopic#blank_cell_format}.

---

##### `currencySymbol`<sup>Optional</sup> <a name="currencySymbol" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions.property.currencySymbol"></a>

```typescript
public readonly currencySymbol: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#currency_symbol | QuicksightTopic#currency_symbol}.

---

##### `dateFormat`<sup>Optional</sup> <a name="dateFormat" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions.property.dateFormat"></a>

```typescript
public readonly dateFormat: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#date_format | QuicksightTopic#date_format}.

---

##### `decimalSeparator`<sup>Optional</sup> <a name="decimalSeparator" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions.property.decimalSeparator"></a>

```typescript
public readonly decimalSeparator: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#decimal_separator | QuicksightTopic#decimal_separator}.

---

##### `fractionDigits`<sup>Optional</sup> <a name="fractionDigits" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions.property.fractionDigits"></a>

```typescript
public readonly fractionDigits: number;
```

- *Type:* number

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#fraction_digits | QuicksightTopic#fraction_digits}.

---

##### `groupingSeparator`<sup>Optional</sup> <a name="groupingSeparator" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions.property.groupingSeparator"></a>

```typescript
public readonly groupingSeparator: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#grouping_separator | QuicksightTopic#grouping_separator}.

---

##### `negativeFormat`<sup>Optional</sup> <a name="negativeFormat" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions.property.negativeFormat"></a>

```typescript
public readonly negativeFormat: QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptionsNegativeFormat;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptionsNegativeFormat">QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptionsNegativeFormat</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#negative_format | QuicksightTopic#negative_format}.

---

##### `prefix`<sup>Optional</sup> <a name="prefix" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions.property.prefix"></a>

```typescript
public readonly prefix: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#prefix | QuicksightTopic#prefix}.

---

##### `suffix`<sup>Optional</sup> <a name="suffix" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions.property.suffix"></a>

```typescript
public readonly suffix: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#suffix | QuicksightTopic#suffix}.

---

##### `unitScaler`<sup>Optional</sup> <a name="unitScaler" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions.property.unitScaler"></a>

```typescript
public readonly unitScaler: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#unit_scaler | QuicksightTopic#unit_scaler}.

---

##### `useBlankCellFormat`<sup>Optional</sup> <a name="useBlankCellFormat" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions.property.useBlankCellFormat"></a>

```typescript
public readonly useBlankCellFormat: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#use_blank_cell_format | QuicksightTopic#use_blank_cell_format}.

---

##### `useGrouping`<sup>Optional</sup> <a name="useGrouping" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptions.property.useGrouping"></a>

```typescript
public readonly useGrouping: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#use_grouping | QuicksightTopic#use_grouping}.

---

### QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptionsNegativeFormat <a name="QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptionsNegativeFormat" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptionsNegativeFormat"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptionsNegativeFormat.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptionsNegativeFormat: quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptionsNegativeFormat = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptionsNegativeFormat.property.prefix">prefix</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#prefix \| QuicksightTopic#prefix}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptionsNegativeFormat.property.suffix">suffix</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#suffix \| QuicksightTopic#suffix}. |

---

##### `prefix`<sup>Optional</sup> <a name="prefix" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptionsNegativeFormat.property.prefix"></a>

```typescript
public readonly prefix: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#prefix | QuicksightTopic#prefix}.

---

##### `suffix`<sup>Optional</sup> <a name="suffix" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormattingDisplayFormatOptionsNegativeFormat.property.suffix"></a>

```typescript
public readonly suffix: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#suffix | QuicksightTopic#suffix}.

---

### QuicksightTopicDataSetsCalculatedFieldsSemanticType <a name="QuicksightTopicDataSetsCalculatedFieldsSemanticType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsSemanticType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsSemanticType.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSetsCalculatedFieldsSemanticType: quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsSemanticType = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsSemanticType.property.falseyCellValue">falseyCellValue</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#falsey_cell_value \| QuicksightTopic#falsey_cell_value}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsSemanticType.property.falseyCellValueSynonyms">falseyCellValueSynonyms</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#falsey_cell_value_synonyms \| QuicksightTopic#falsey_cell_value_synonyms}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsSemanticType.property.subTypeName">subTypeName</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#sub_type_name \| QuicksightTopic#sub_type_name}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsSemanticType.property.truthyCellValue">truthyCellValue</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#truthy_cell_value \| QuicksightTopic#truthy_cell_value}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsSemanticType.property.truthyCellValueSynonyms">truthyCellValueSynonyms</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#truthy_cell_value_synonyms \| QuicksightTopic#truthy_cell_value_synonyms}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsSemanticType.property.typeName">typeName</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#type_name \| QuicksightTopic#type_name}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsSemanticType.property.typeParameters">typeParameters</a></code> | <code>{[ key: string ]: string}</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#type_parameters \| QuicksightTopic#type_parameters}. |

---

##### `falseyCellValue`<sup>Optional</sup> <a name="falseyCellValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsSemanticType.property.falseyCellValue"></a>

```typescript
public readonly falseyCellValue: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#falsey_cell_value | QuicksightTopic#falsey_cell_value}.

---

##### `falseyCellValueSynonyms`<sup>Optional</sup> <a name="falseyCellValueSynonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsSemanticType.property.falseyCellValueSynonyms"></a>

```typescript
public readonly falseyCellValueSynonyms: string[];
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#falsey_cell_value_synonyms | QuicksightTopic#falsey_cell_value_synonyms}.

---

##### `subTypeName`<sup>Optional</sup> <a name="subTypeName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsSemanticType.property.subTypeName"></a>

```typescript
public readonly subTypeName: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#sub_type_name | QuicksightTopic#sub_type_name}.

---

##### `truthyCellValue`<sup>Optional</sup> <a name="truthyCellValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsSemanticType.property.truthyCellValue"></a>

```typescript
public readonly truthyCellValue: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#truthy_cell_value | QuicksightTopic#truthy_cell_value}.

---

##### `truthyCellValueSynonyms`<sup>Optional</sup> <a name="truthyCellValueSynonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsSemanticType.property.truthyCellValueSynonyms"></a>

```typescript
public readonly truthyCellValueSynonyms: string[];
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#truthy_cell_value_synonyms | QuicksightTopic#truthy_cell_value_synonyms}.

---

##### `typeName`<sup>Optional</sup> <a name="typeName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsSemanticType.property.typeName"></a>

```typescript
public readonly typeName: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#type_name | QuicksightTopic#type_name}.

---

##### `typeParameters`<sup>Optional</sup> <a name="typeParameters" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsSemanticType.property.typeParameters"></a>

```typescript
public readonly typeParameters: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#type_parameters | QuicksightTopic#type_parameters}.

---

### QuicksightTopicDataSetsColumns <a name="QuicksightTopicDataSetsColumns" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSetsColumns: quicksightTopic.QuicksightTopicDataSetsColumns = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.aggregation">aggregation</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#aggregation \| QuicksightTopic#aggregation}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.allowedAggregations">allowedAggregations</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#allowed_aggregations \| QuicksightTopic#allowed_aggregations}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.cellValueSynonyms">cellValueSynonyms</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonyms">QuicksightTopicDataSetsColumnsCellValueSynonyms</a>[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#cell_value_synonyms \| QuicksightTopic#cell_value_synonyms}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.columnDataRole">columnDataRole</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#column_data_role \| QuicksightTopic#column_data_role}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.columnDescription">columnDescription</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#column_description \| QuicksightTopic#column_description}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.columnFriendlyName">columnFriendlyName</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#column_friendly_name \| QuicksightTopic#column_friendly_name}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.columnName">columnName</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#column_name \| QuicksightTopic#column_name}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.columnSynonyms">columnSynonyms</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#column_synonyms \| QuicksightTopic#column_synonyms}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.comparativeOrder">comparativeOrder</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrder">QuicksightTopicDataSetsColumnsComparativeOrder</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#comparative_order \| QuicksightTopic#comparative_order}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.defaultFormatting">defaultFormatting</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormatting">QuicksightTopicDataSetsColumnsDefaultFormatting</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#default_formatting \| QuicksightTopic#default_formatting}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.disableIndexing">disableIndexing</a></code> | <code>boolean \| cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#disable_indexing \| QuicksightTopic#disable_indexing}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.isIncludedInTopic">isIncludedInTopic</a></code> | <code>boolean \| cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#is_included_in_topic \| QuicksightTopic#is_included_in_topic}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.neverAggregateInFilter">neverAggregateInFilter</a></code> | <code>boolean \| cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#never_aggregate_in_filter \| QuicksightTopic#never_aggregate_in_filter}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.nonAdditive">nonAdditive</a></code> | <code>boolean \| cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#non_additive \| QuicksightTopic#non_additive}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.notAllowedAggregations">notAllowedAggregations</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#not_allowed_aggregations \| QuicksightTopic#not_allowed_aggregations}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.semanticType">semanticType</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticType">QuicksightTopicDataSetsColumnsSemanticType</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#semantic_type \| QuicksightTopic#semantic_type}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.timeGranularity">timeGranularity</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#time_granularity \| QuicksightTopic#time_granularity}. |

---

##### `aggregation`<sup>Optional</sup> <a name="aggregation" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.aggregation"></a>

```typescript
public readonly aggregation: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#aggregation | QuicksightTopic#aggregation}.

---

##### `allowedAggregations`<sup>Optional</sup> <a name="allowedAggregations" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.allowedAggregations"></a>

```typescript
public readonly allowedAggregations: string[];
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#allowed_aggregations | QuicksightTopic#allowed_aggregations}.

---

##### `cellValueSynonyms`<sup>Optional</sup> <a name="cellValueSynonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.cellValueSynonyms"></a>

```typescript
public readonly cellValueSynonyms: IResolvable | QuicksightTopicDataSetsColumnsCellValueSynonyms[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonyms">QuicksightTopicDataSetsColumnsCellValueSynonyms</a>[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#cell_value_synonyms | QuicksightTopic#cell_value_synonyms}.

---

##### `columnDataRole`<sup>Optional</sup> <a name="columnDataRole" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.columnDataRole"></a>

```typescript
public readonly columnDataRole: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#column_data_role | QuicksightTopic#column_data_role}.

---

##### `columnDescription`<sup>Optional</sup> <a name="columnDescription" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.columnDescription"></a>

```typescript
public readonly columnDescription: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#column_description | QuicksightTopic#column_description}.

---

##### `columnFriendlyName`<sup>Optional</sup> <a name="columnFriendlyName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.columnFriendlyName"></a>

```typescript
public readonly columnFriendlyName: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#column_friendly_name | QuicksightTopic#column_friendly_name}.

---

##### `columnName`<sup>Optional</sup> <a name="columnName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.columnName"></a>

```typescript
public readonly columnName: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#column_name | QuicksightTopic#column_name}.

---

##### `columnSynonyms`<sup>Optional</sup> <a name="columnSynonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.columnSynonyms"></a>

```typescript
public readonly columnSynonyms: string[];
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#column_synonyms | QuicksightTopic#column_synonyms}.

---

##### `comparativeOrder`<sup>Optional</sup> <a name="comparativeOrder" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.comparativeOrder"></a>

```typescript
public readonly comparativeOrder: QuicksightTopicDataSetsColumnsComparativeOrder;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrder">QuicksightTopicDataSetsColumnsComparativeOrder</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#comparative_order | QuicksightTopic#comparative_order}.

---

##### `defaultFormatting`<sup>Optional</sup> <a name="defaultFormatting" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.defaultFormatting"></a>

```typescript
public readonly defaultFormatting: QuicksightTopicDataSetsColumnsDefaultFormatting;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormatting">QuicksightTopicDataSetsColumnsDefaultFormatting</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#default_formatting | QuicksightTopic#default_formatting}.

---

##### `disableIndexing`<sup>Optional</sup> <a name="disableIndexing" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.disableIndexing"></a>

```typescript
public readonly disableIndexing: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#disable_indexing | QuicksightTopic#disable_indexing}.

---

##### `isIncludedInTopic`<sup>Optional</sup> <a name="isIncludedInTopic" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.isIncludedInTopic"></a>

```typescript
public readonly isIncludedInTopic: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#is_included_in_topic | QuicksightTopic#is_included_in_topic}.

---

##### `neverAggregateInFilter`<sup>Optional</sup> <a name="neverAggregateInFilter" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.neverAggregateInFilter"></a>

```typescript
public readonly neverAggregateInFilter: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#never_aggregate_in_filter | QuicksightTopic#never_aggregate_in_filter}.

---

##### `nonAdditive`<sup>Optional</sup> <a name="nonAdditive" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.nonAdditive"></a>

```typescript
public readonly nonAdditive: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#non_additive | QuicksightTopic#non_additive}.

---

##### `notAllowedAggregations`<sup>Optional</sup> <a name="notAllowedAggregations" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.notAllowedAggregations"></a>

```typescript
public readonly notAllowedAggregations: string[];
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#not_allowed_aggregations | QuicksightTopic#not_allowed_aggregations}.

---

##### `semanticType`<sup>Optional</sup> <a name="semanticType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.semanticType"></a>

```typescript
public readonly semanticType: QuicksightTopicDataSetsColumnsSemanticType;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticType">QuicksightTopicDataSetsColumnsSemanticType</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#semantic_type | QuicksightTopic#semantic_type}.

---

##### `timeGranularity`<sup>Optional</sup> <a name="timeGranularity" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns.property.timeGranularity"></a>

```typescript
public readonly timeGranularity: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#time_granularity | QuicksightTopic#time_granularity}.

---

### QuicksightTopicDataSetsColumnsCellValueSynonyms <a name="QuicksightTopicDataSetsColumnsCellValueSynonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonyms"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonyms.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSetsColumnsCellValueSynonyms: quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonyms = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonyms.property.cellValue">cellValue</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#cell_value \| QuicksightTopic#cell_value}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonyms.property.synonyms">synonyms</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#synonyms \| QuicksightTopic#synonyms}. |

---

##### `cellValue`<sup>Optional</sup> <a name="cellValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonyms.property.cellValue"></a>

```typescript
public readonly cellValue: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#cell_value | QuicksightTopic#cell_value}.

---

##### `synonyms`<sup>Optional</sup> <a name="synonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonyms.property.synonyms"></a>

```typescript
public readonly synonyms: string[];
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#synonyms | QuicksightTopic#synonyms}.

---

### QuicksightTopicDataSetsColumnsComparativeOrder <a name="QuicksightTopicDataSetsColumnsComparativeOrder" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrder"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrder.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSetsColumnsComparativeOrder: quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrder = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrder.property.specifedOrder">specifedOrder</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#specifed_order \| QuicksightTopic#specifed_order}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrder.property.treatUndefinedSpecifiedValues">treatUndefinedSpecifiedValues</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#treat_undefined_specified_values \| QuicksightTopic#treat_undefined_specified_values}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrder.property.useOrdering">useOrdering</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#use_ordering \| QuicksightTopic#use_ordering}. |

---

##### `specifedOrder`<sup>Optional</sup> <a name="specifedOrder" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrder.property.specifedOrder"></a>

```typescript
public readonly specifedOrder: string[];
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#specifed_order | QuicksightTopic#specifed_order}.

---

##### `treatUndefinedSpecifiedValues`<sup>Optional</sup> <a name="treatUndefinedSpecifiedValues" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrder.property.treatUndefinedSpecifiedValues"></a>

```typescript
public readonly treatUndefinedSpecifiedValues: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#treat_undefined_specified_values | QuicksightTopic#treat_undefined_specified_values}.

---

##### `useOrdering`<sup>Optional</sup> <a name="useOrdering" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrder.property.useOrdering"></a>

```typescript
public readonly useOrdering: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#use_ordering | QuicksightTopic#use_ordering}.

---

### QuicksightTopicDataSetsColumnsDefaultFormatting <a name="QuicksightTopicDataSetsColumnsDefaultFormatting" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormatting"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormatting.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSetsColumnsDefaultFormatting: quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormatting = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormatting.property.displayFormat">displayFormat</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#display_format \| QuicksightTopic#display_format}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormatting.property.displayFormatOptions">displayFormatOptions</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions">QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#display_format_options \| QuicksightTopic#display_format_options}. |

---

##### `displayFormat`<sup>Optional</sup> <a name="displayFormat" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormatting.property.displayFormat"></a>

```typescript
public readonly displayFormat: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#display_format | QuicksightTopic#display_format}.

---

##### `displayFormatOptions`<sup>Optional</sup> <a name="displayFormatOptions" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormatting.property.displayFormatOptions"></a>

```typescript
public readonly displayFormatOptions: QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions">QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#display_format_options | QuicksightTopic#display_format_options}.

---

### QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions <a name="QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions: quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions.property.blankCellFormat">blankCellFormat</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#blank_cell_format \| QuicksightTopic#blank_cell_format}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions.property.currencySymbol">currencySymbol</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#currency_symbol \| QuicksightTopic#currency_symbol}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions.property.dateFormat">dateFormat</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#date_format \| QuicksightTopic#date_format}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions.property.decimalSeparator">decimalSeparator</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#decimal_separator \| QuicksightTopic#decimal_separator}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions.property.fractionDigits">fractionDigits</a></code> | <code>number</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#fraction_digits \| QuicksightTopic#fraction_digits}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions.property.groupingSeparator">groupingSeparator</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#grouping_separator \| QuicksightTopic#grouping_separator}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions.property.negativeFormat">negativeFormat</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormat">QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormat</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#negative_format \| QuicksightTopic#negative_format}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions.property.prefix">prefix</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#prefix \| QuicksightTopic#prefix}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions.property.suffix">suffix</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#suffix \| QuicksightTopic#suffix}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions.property.unitScaler">unitScaler</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#unit_scaler \| QuicksightTopic#unit_scaler}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions.property.useBlankCellFormat">useBlankCellFormat</a></code> | <code>boolean \| cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#use_blank_cell_format \| QuicksightTopic#use_blank_cell_format}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions.property.useGrouping">useGrouping</a></code> | <code>boolean \| cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#use_grouping \| QuicksightTopic#use_grouping}. |

---

##### `blankCellFormat`<sup>Optional</sup> <a name="blankCellFormat" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions.property.blankCellFormat"></a>

```typescript
public readonly blankCellFormat: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#blank_cell_format | QuicksightTopic#blank_cell_format}.

---

##### `currencySymbol`<sup>Optional</sup> <a name="currencySymbol" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions.property.currencySymbol"></a>

```typescript
public readonly currencySymbol: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#currency_symbol | QuicksightTopic#currency_symbol}.

---

##### `dateFormat`<sup>Optional</sup> <a name="dateFormat" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions.property.dateFormat"></a>

```typescript
public readonly dateFormat: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#date_format | QuicksightTopic#date_format}.

---

##### `decimalSeparator`<sup>Optional</sup> <a name="decimalSeparator" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions.property.decimalSeparator"></a>

```typescript
public readonly decimalSeparator: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#decimal_separator | QuicksightTopic#decimal_separator}.

---

##### `fractionDigits`<sup>Optional</sup> <a name="fractionDigits" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions.property.fractionDigits"></a>

```typescript
public readonly fractionDigits: number;
```

- *Type:* number

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#fraction_digits | QuicksightTopic#fraction_digits}.

---

##### `groupingSeparator`<sup>Optional</sup> <a name="groupingSeparator" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions.property.groupingSeparator"></a>

```typescript
public readonly groupingSeparator: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#grouping_separator | QuicksightTopic#grouping_separator}.

---

##### `negativeFormat`<sup>Optional</sup> <a name="negativeFormat" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions.property.negativeFormat"></a>

```typescript
public readonly negativeFormat: QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormat;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormat">QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormat</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#negative_format | QuicksightTopic#negative_format}.

---

##### `prefix`<sup>Optional</sup> <a name="prefix" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions.property.prefix"></a>

```typescript
public readonly prefix: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#prefix | QuicksightTopic#prefix}.

---

##### `suffix`<sup>Optional</sup> <a name="suffix" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions.property.suffix"></a>

```typescript
public readonly suffix: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#suffix | QuicksightTopic#suffix}.

---

##### `unitScaler`<sup>Optional</sup> <a name="unitScaler" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions.property.unitScaler"></a>

```typescript
public readonly unitScaler: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#unit_scaler | QuicksightTopic#unit_scaler}.

---

##### `useBlankCellFormat`<sup>Optional</sup> <a name="useBlankCellFormat" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions.property.useBlankCellFormat"></a>

```typescript
public readonly useBlankCellFormat: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#use_blank_cell_format | QuicksightTopic#use_blank_cell_format}.

---

##### `useGrouping`<sup>Optional</sup> <a name="useGrouping" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions.property.useGrouping"></a>

```typescript
public readonly useGrouping: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#use_grouping | QuicksightTopic#use_grouping}.

---

### QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormat <a name="QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormat" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormat"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormat.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormat: quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormat = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormat.property.prefix">prefix</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#prefix \| QuicksightTopic#prefix}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormat.property.suffix">suffix</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#suffix \| QuicksightTopic#suffix}. |

---

##### `prefix`<sup>Optional</sup> <a name="prefix" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormat.property.prefix"></a>

```typescript
public readonly prefix: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#prefix | QuicksightTopic#prefix}.

---

##### `suffix`<sup>Optional</sup> <a name="suffix" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormat.property.suffix"></a>

```typescript
public readonly suffix: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#suffix | QuicksightTopic#suffix}.

---

### QuicksightTopicDataSetsColumnsSemanticType <a name="QuicksightTopicDataSetsColumnsSemanticType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticType.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSetsColumnsSemanticType: quicksightTopic.QuicksightTopicDataSetsColumnsSemanticType = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticType.property.falseyCellValue">falseyCellValue</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#falsey_cell_value \| QuicksightTopic#falsey_cell_value}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticType.property.falseyCellValueSynonyms">falseyCellValueSynonyms</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#falsey_cell_value_synonyms \| QuicksightTopic#falsey_cell_value_synonyms}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticType.property.subTypeName">subTypeName</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#sub_type_name \| QuicksightTopic#sub_type_name}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticType.property.truthyCellValue">truthyCellValue</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#truthy_cell_value \| QuicksightTopic#truthy_cell_value}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticType.property.truthyCellValueSynonyms">truthyCellValueSynonyms</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#truthy_cell_value_synonyms \| QuicksightTopic#truthy_cell_value_synonyms}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticType.property.typeName">typeName</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#type_name \| QuicksightTopic#type_name}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticType.property.typeParameters">typeParameters</a></code> | <code>{[ key: string ]: string}</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#type_parameters \| QuicksightTopic#type_parameters}. |

---

##### `falseyCellValue`<sup>Optional</sup> <a name="falseyCellValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticType.property.falseyCellValue"></a>

```typescript
public readonly falseyCellValue: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#falsey_cell_value | QuicksightTopic#falsey_cell_value}.

---

##### `falseyCellValueSynonyms`<sup>Optional</sup> <a name="falseyCellValueSynonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticType.property.falseyCellValueSynonyms"></a>

```typescript
public readonly falseyCellValueSynonyms: string[];
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#falsey_cell_value_synonyms | QuicksightTopic#falsey_cell_value_synonyms}.

---

##### `subTypeName`<sup>Optional</sup> <a name="subTypeName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticType.property.subTypeName"></a>

```typescript
public readonly subTypeName: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#sub_type_name | QuicksightTopic#sub_type_name}.

---

##### `truthyCellValue`<sup>Optional</sup> <a name="truthyCellValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticType.property.truthyCellValue"></a>

```typescript
public readonly truthyCellValue: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#truthy_cell_value | QuicksightTopic#truthy_cell_value}.

---

##### `truthyCellValueSynonyms`<sup>Optional</sup> <a name="truthyCellValueSynonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticType.property.truthyCellValueSynonyms"></a>

```typescript
public readonly truthyCellValueSynonyms: string[];
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#truthy_cell_value_synonyms | QuicksightTopic#truthy_cell_value_synonyms}.

---

##### `typeName`<sup>Optional</sup> <a name="typeName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticType.property.typeName"></a>

```typescript
public readonly typeName: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#type_name | QuicksightTopic#type_name}.

---

##### `typeParameters`<sup>Optional</sup> <a name="typeParameters" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticType.property.typeParameters"></a>

```typescript
public readonly typeParameters: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#type_parameters | QuicksightTopic#type_parameters}.

---

### QuicksightTopicDataSetsDataAggregation <a name="QuicksightTopicDataSetsDataAggregation" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregation"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregation.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSetsDataAggregation: quicksightTopic.QuicksightTopicDataSetsDataAggregation = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregation.property.datasetRowDateGranularity">datasetRowDateGranularity</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#dataset_row_date_granularity \| QuicksightTopic#dataset_row_date_granularity}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregation.property.defaultDateColumnName">defaultDateColumnName</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#default_date_column_name \| QuicksightTopic#default_date_column_name}. |

---

##### `datasetRowDateGranularity`<sup>Optional</sup> <a name="datasetRowDateGranularity" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregation.property.datasetRowDateGranularity"></a>

```typescript
public readonly datasetRowDateGranularity: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#dataset_row_date_granularity | QuicksightTopic#dataset_row_date_granularity}.

---

##### `defaultDateColumnName`<sup>Optional</sup> <a name="defaultDateColumnName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregation.property.defaultDateColumnName"></a>

```typescript
public readonly defaultDateColumnName: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#default_date_column_name | QuicksightTopic#default_date_column_name}.

---

### QuicksightTopicDataSetsFilters <a name="QuicksightTopicDataSetsFilters" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFilters"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFilters.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSetsFilters: quicksightTopic.QuicksightTopicDataSetsFilters = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFilters.property.categoryFilter">categoryFilter</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilter">QuicksightTopicDataSetsFiltersCategoryFilter</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#category_filter \| QuicksightTopic#category_filter}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFilters.property.dateRangeFilter">dateRangeFilter</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilter">QuicksightTopicDataSetsFiltersDateRangeFilter</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#date_range_filter \| QuicksightTopic#date_range_filter}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFilters.property.filterClass">filterClass</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#filter_class \| QuicksightTopic#filter_class}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFilters.property.filterDescription">filterDescription</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#filter_description \| QuicksightTopic#filter_description}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFilters.property.filterName">filterName</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#filter_name \| QuicksightTopic#filter_name}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFilters.property.filterSynonyms">filterSynonyms</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#filter_synonyms \| QuicksightTopic#filter_synonyms}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFilters.property.filterType">filterType</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#filter_type \| QuicksightTopic#filter_type}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFilters.property.numericEqualityFilter">numericEqualityFilter</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilter">QuicksightTopicDataSetsFiltersNumericEqualityFilter</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#numeric_equality_filter \| QuicksightTopic#numeric_equality_filter}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFilters.property.numericRangeFilter">numericRangeFilter</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilter">QuicksightTopicDataSetsFiltersNumericRangeFilter</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#numeric_range_filter \| QuicksightTopic#numeric_range_filter}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFilters.property.operandFieldName">operandFieldName</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#operand_field_name \| QuicksightTopic#operand_field_name}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFilters.property.relativeDateFilter">relativeDateFilter</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilter">QuicksightTopicDataSetsFiltersRelativeDateFilter</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#relative_date_filter \| QuicksightTopic#relative_date_filter}. |

---

##### `categoryFilter`<sup>Optional</sup> <a name="categoryFilter" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFilters.property.categoryFilter"></a>

```typescript
public readonly categoryFilter: QuicksightTopicDataSetsFiltersCategoryFilter;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilter">QuicksightTopicDataSetsFiltersCategoryFilter</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#category_filter | QuicksightTopic#category_filter}.

---

##### `dateRangeFilter`<sup>Optional</sup> <a name="dateRangeFilter" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFilters.property.dateRangeFilter"></a>

```typescript
public readonly dateRangeFilter: QuicksightTopicDataSetsFiltersDateRangeFilter;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilter">QuicksightTopicDataSetsFiltersDateRangeFilter</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#date_range_filter | QuicksightTopic#date_range_filter}.

---

##### `filterClass`<sup>Optional</sup> <a name="filterClass" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFilters.property.filterClass"></a>

```typescript
public readonly filterClass: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#filter_class | QuicksightTopic#filter_class}.

---

##### `filterDescription`<sup>Optional</sup> <a name="filterDescription" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFilters.property.filterDescription"></a>

```typescript
public readonly filterDescription: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#filter_description | QuicksightTopic#filter_description}.

---

##### `filterName`<sup>Optional</sup> <a name="filterName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFilters.property.filterName"></a>

```typescript
public readonly filterName: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#filter_name | QuicksightTopic#filter_name}.

---

##### `filterSynonyms`<sup>Optional</sup> <a name="filterSynonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFilters.property.filterSynonyms"></a>

```typescript
public readonly filterSynonyms: string[];
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#filter_synonyms | QuicksightTopic#filter_synonyms}.

---

##### `filterType`<sup>Optional</sup> <a name="filterType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFilters.property.filterType"></a>

```typescript
public readonly filterType: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#filter_type | QuicksightTopic#filter_type}.

---

##### `numericEqualityFilter`<sup>Optional</sup> <a name="numericEqualityFilter" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFilters.property.numericEqualityFilter"></a>

```typescript
public readonly numericEqualityFilter: QuicksightTopicDataSetsFiltersNumericEqualityFilter;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilter">QuicksightTopicDataSetsFiltersNumericEqualityFilter</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#numeric_equality_filter | QuicksightTopic#numeric_equality_filter}.

---

##### `numericRangeFilter`<sup>Optional</sup> <a name="numericRangeFilter" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFilters.property.numericRangeFilter"></a>

```typescript
public readonly numericRangeFilter: QuicksightTopicDataSetsFiltersNumericRangeFilter;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilter">QuicksightTopicDataSetsFiltersNumericRangeFilter</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#numeric_range_filter | QuicksightTopic#numeric_range_filter}.

---

##### `operandFieldName`<sup>Optional</sup> <a name="operandFieldName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFilters.property.operandFieldName"></a>

```typescript
public readonly operandFieldName: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#operand_field_name | QuicksightTopic#operand_field_name}.

---

##### `relativeDateFilter`<sup>Optional</sup> <a name="relativeDateFilter" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFilters.property.relativeDateFilter"></a>

```typescript
public readonly relativeDateFilter: QuicksightTopicDataSetsFiltersRelativeDateFilter;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilter">QuicksightTopicDataSetsFiltersRelativeDateFilter</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#relative_date_filter | QuicksightTopic#relative_date_filter}.

---

### QuicksightTopicDataSetsFiltersCategoryFilter <a name="QuicksightTopicDataSetsFiltersCategoryFilter" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilter"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilter.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSetsFiltersCategoryFilter: quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilter = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilter.property.categoryFilterFunction">categoryFilterFunction</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#category_filter_function \| QuicksightTopic#category_filter_function}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilter.property.categoryFilterType">categoryFilterType</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#category_filter_type \| QuicksightTopic#category_filter_type}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilter.property.constant">constant</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstant">QuicksightTopicDataSetsFiltersCategoryFilterConstant</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#constant \| QuicksightTopic#constant}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilter.property.inverse">inverse</a></code> | <code>boolean \| cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#inverse \| QuicksightTopic#inverse}. |

---

##### `categoryFilterFunction`<sup>Optional</sup> <a name="categoryFilterFunction" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilter.property.categoryFilterFunction"></a>

```typescript
public readonly categoryFilterFunction: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#category_filter_function | QuicksightTopic#category_filter_function}.

---

##### `categoryFilterType`<sup>Optional</sup> <a name="categoryFilterType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilter.property.categoryFilterType"></a>

```typescript
public readonly categoryFilterType: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#category_filter_type | QuicksightTopic#category_filter_type}.

---

##### `constant`<sup>Optional</sup> <a name="constant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilter.property.constant"></a>

```typescript
public readonly constant: QuicksightTopicDataSetsFiltersCategoryFilterConstant;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstant">QuicksightTopicDataSetsFiltersCategoryFilterConstant</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#constant | QuicksightTopic#constant}.

---

##### `inverse`<sup>Optional</sup> <a name="inverse" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilter.property.inverse"></a>

```typescript
public readonly inverse: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#inverse | QuicksightTopic#inverse}.

---

### QuicksightTopicDataSetsFiltersCategoryFilterConstant <a name="QuicksightTopicDataSetsFiltersCategoryFilterConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstant"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstant.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSetsFiltersCategoryFilterConstant: quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstant = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstant.property.collectiveConstant">collectiveConstant</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstant">QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstant</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#collective_constant \| QuicksightTopic#collective_constant}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstant.property.constantType">constantType</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#constant_type \| QuicksightTopic#constant_type}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstant.property.singularConstant">singularConstant</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#singular_constant \| QuicksightTopic#singular_constant}. |

---

##### `collectiveConstant`<sup>Optional</sup> <a name="collectiveConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstant.property.collectiveConstant"></a>

```typescript
public readonly collectiveConstant: QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstant;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstant">QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstant</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#collective_constant | QuicksightTopic#collective_constant}.

---

##### `constantType`<sup>Optional</sup> <a name="constantType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstant.property.constantType"></a>

```typescript
public readonly constantType: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#constant_type | QuicksightTopic#constant_type}.

---

##### `singularConstant`<sup>Optional</sup> <a name="singularConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstant.property.singularConstant"></a>

```typescript
public readonly singularConstant: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#singular_constant | QuicksightTopic#singular_constant}.

---

### QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstant <a name="QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstant"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstant.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstant: quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstant = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstant.property.valueList">valueList</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#value_list \| QuicksightTopic#value_list}. |

---

##### `valueList`<sup>Optional</sup> <a name="valueList" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstant.property.valueList"></a>

```typescript
public readonly valueList: string[];
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#value_list | QuicksightTopic#value_list}.

---

### QuicksightTopicDataSetsFiltersDateRangeFilter <a name="QuicksightTopicDataSetsFiltersDateRangeFilter" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilter"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilter.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSetsFiltersDateRangeFilter: quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilter = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilter.property.constant">constant</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstant">QuicksightTopicDataSetsFiltersDateRangeFilterConstant</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#constant \| QuicksightTopic#constant}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilter.property.inclusive">inclusive</a></code> | <code>boolean \| cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#inclusive \| QuicksightTopic#inclusive}. |

---

##### `constant`<sup>Optional</sup> <a name="constant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilter.property.constant"></a>

```typescript
public readonly constant: QuicksightTopicDataSetsFiltersDateRangeFilterConstant;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstant">QuicksightTopicDataSetsFiltersDateRangeFilterConstant</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#constant | QuicksightTopic#constant}.

---

##### `inclusive`<sup>Optional</sup> <a name="inclusive" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilter.property.inclusive"></a>

```typescript
public readonly inclusive: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#inclusive | QuicksightTopic#inclusive}.

---

### QuicksightTopicDataSetsFiltersDateRangeFilterConstant <a name="QuicksightTopicDataSetsFiltersDateRangeFilterConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstant"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstant.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSetsFiltersDateRangeFilterConstant: quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstant = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstant.property.constantType">constantType</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#constant_type \| QuicksightTopic#constant_type}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstant.property.rangeConstant">rangeConstant</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstant">QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstant</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#range_constant \| QuicksightTopic#range_constant}. |

---

##### `constantType`<sup>Optional</sup> <a name="constantType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstant.property.constantType"></a>

```typescript
public readonly constantType: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#constant_type | QuicksightTopic#constant_type}.

---

##### `rangeConstant`<sup>Optional</sup> <a name="rangeConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstant.property.rangeConstant"></a>

```typescript
public readonly rangeConstant: QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstant;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstant">QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstant</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#range_constant | QuicksightTopic#range_constant}.

---

### QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstant <a name="QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstant"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstant.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstant: quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstant = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstant.property.maximum">maximum</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#maximum \| QuicksightTopic#maximum}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstant.property.minimum">minimum</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#minimum \| QuicksightTopic#minimum}. |

---

##### `maximum`<sup>Optional</sup> <a name="maximum" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstant.property.maximum"></a>

```typescript
public readonly maximum: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#maximum | QuicksightTopic#maximum}.

---

##### `minimum`<sup>Optional</sup> <a name="minimum" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstant.property.minimum"></a>

```typescript
public readonly minimum: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#minimum | QuicksightTopic#minimum}.

---

### QuicksightTopicDataSetsFiltersNumericEqualityFilter <a name="QuicksightTopicDataSetsFiltersNumericEqualityFilter" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilter"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilter.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSetsFiltersNumericEqualityFilter: quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilter = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilter.property.aggregation">aggregation</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#aggregation \| QuicksightTopic#aggregation}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilter.property.constant">constant</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterConstant">QuicksightTopicDataSetsFiltersNumericEqualityFilterConstant</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#constant \| QuicksightTopic#constant}. |

---

##### `aggregation`<sup>Optional</sup> <a name="aggregation" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilter.property.aggregation"></a>

```typescript
public readonly aggregation: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#aggregation | QuicksightTopic#aggregation}.

---

##### `constant`<sup>Optional</sup> <a name="constant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilter.property.constant"></a>

```typescript
public readonly constant: QuicksightTopicDataSetsFiltersNumericEqualityFilterConstant;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterConstant">QuicksightTopicDataSetsFiltersNumericEqualityFilterConstant</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#constant | QuicksightTopic#constant}.

---

### QuicksightTopicDataSetsFiltersNumericEqualityFilterConstant <a name="QuicksightTopicDataSetsFiltersNumericEqualityFilterConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterConstant"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterConstant.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSetsFiltersNumericEqualityFilterConstant: quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterConstant = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterConstant.property.constantType">constantType</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#constant_type \| QuicksightTopic#constant_type}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterConstant.property.singularConstant">singularConstant</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#singular_constant \| QuicksightTopic#singular_constant}. |

---

##### `constantType`<sup>Optional</sup> <a name="constantType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterConstant.property.constantType"></a>

```typescript
public readonly constantType: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#constant_type | QuicksightTopic#constant_type}.

---

##### `singularConstant`<sup>Optional</sup> <a name="singularConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterConstant.property.singularConstant"></a>

```typescript
public readonly singularConstant: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#singular_constant | QuicksightTopic#singular_constant}.

---

### QuicksightTopicDataSetsFiltersNumericRangeFilter <a name="QuicksightTopicDataSetsFiltersNumericRangeFilter" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilter"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilter.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSetsFiltersNumericRangeFilter: quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilter = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilter.property.aggregation">aggregation</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#aggregation \| QuicksightTopic#aggregation}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilter.property.constant">constant</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterConstant">QuicksightTopicDataSetsFiltersNumericRangeFilterConstant</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#constant \| QuicksightTopic#constant}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilter.property.inclusive">inclusive</a></code> | <code>boolean \| cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#inclusive \| QuicksightTopic#inclusive}. |

---

##### `aggregation`<sup>Optional</sup> <a name="aggregation" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilter.property.aggregation"></a>

```typescript
public readonly aggregation: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#aggregation | QuicksightTopic#aggregation}.

---

##### `constant`<sup>Optional</sup> <a name="constant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilter.property.constant"></a>

```typescript
public readonly constant: QuicksightTopicDataSetsFiltersNumericRangeFilterConstant;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterConstant">QuicksightTopicDataSetsFiltersNumericRangeFilterConstant</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#constant | QuicksightTopic#constant}.

---

##### `inclusive`<sup>Optional</sup> <a name="inclusive" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilter.property.inclusive"></a>

```typescript
public readonly inclusive: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#inclusive | QuicksightTopic#inclusive}.

---

### QuicksightTopicDataSetsFiltersNumericRangeFilterConstant <a name="QuicksightTopicDataSetsFiltersNumericRangeFilterConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterConstant"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterConstant.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSetsFiltersNumericRangeFilterConstant: quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterConstant = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterConstant.property.constantType">constantType</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#constant_type \| QuicksightTopic#constant_type}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterConstant.property.rangeConstant">rangeConstant</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterConstantRangeConstant">QuicksightTopicDataSetsFiltersNumericRangeFilterConstantRangeConstant</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#range_constant \| QuicksightTopic#range_constant}. |

---

##### `constantType`<sup>Optional</sup> <a name="constantType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterConstant.property.constantType"></a>

```typescript
public readonly constantType: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#constant_type | QuicksightTopic#constant_type}.

---

##### `rangeConstant`<sup>Optional</sup> <a name="rangeConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterConstant.property.rangeConstant"></a>

```typescript
public readonly rangeConstant: QuicksightTopicDataSetsFiltersNumericRangeFilterConstantRangeConstant;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterConstantRangeConstant">QuicksightTopicDataSetsFiltersNumericRangeFilterConstantRangeConstant</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#range_constant | QuicksightTopic#range_constant}.

---

### QuicksightTopicDataSetsFiltersNumericRangeFilterConstantRangeConstant <a name="QuicksightTopicDataSetsFiltersNumericRangeFilterConstantRangeConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterConstantRangeConstant"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterConstantRangeConstant.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSetsFiltersNumericRangeFilterConstantRangeConstant: quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterConstantRangeConstant = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterConstantRangeConstant.property.maximum">maximum</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#maximum \| QuicksightTopic#maximum}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterConstantRangeConstant.property.minimum">minimum</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#minimum \| QuicksightTopic#minimum}. |

---

##### `maximum`<sup>Optional</sup> <a name="maximum" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterConstantRangeConstant.property.maximum"></a>

```typescript
public readonly maximum: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#maximum | QuicksightTopic#maximum}.

---

##### `minimum`<sup>Optional</sup> <a name="minimum" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterConstantRangeConstant.property.minimum"></a>

```typescript
public readonly minimum: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#minimum | QuicksightTopic#minimum}.

---

### QuicksightTopicDataSetsFiltersRelativeDateFilter <a name="QuicksightTopicDataSetsFiltersRelativeDateFilter" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilter"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilter.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSetsFiltersRelativeDateFilter: quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilter = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilter.property.constant">constant</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstant">QuicksightTopicDataSetsFiltersRelativeDateFilterConstant</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#constant \| QuicksightTopic#constant}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilter.property.relativeDateFilterFunction">relativeDateFilterFunction</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#relative_date_filter_function \| QuicksightTopic#relative_date_filter_function}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilter.property.timeGranularity">timeGranularity</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#time_granularity \| QuicksightTopic#time_granularity}. |

---

##### `constant`<sup>Optional</sup> <a name="constant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilter.property.constant"></a>

```typescript
public readonly constant: QuicksightTopicDataSetsFiltersRelativeDateFilterConstant;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstant">QuicksightTopicDataSetsFiltersRelativeDateFilterConstant</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#constant | QuicksightTopic#constant}.

---

##### `relativeDateFilterFunction`<sup>Optional</sup> <a name="relativeDateFilterFunction" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilter.property.relativeDateFilterFunction"></a>

```typescript
public readonly relativeDateFilterFunction: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#relative_date_filter_function | QuicksightTopic#relative_date_filter_function}.

---

##### `timeGranularity`<sup>Optional</sup> <a name="timeGranularity" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilter.property.timeGranularity"></a>

```typescript
public readonly timeGranularity: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#time_granularity | QuicksightTopic#time_granularity}.

---

### QuicksightTopicDataSetsFiltersRelativeDateFilterConstant <a name="QuicksightTopicDataSetsFiltersRelativeDateFilterConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstant"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstant.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSetsFiltersRelativeDateFilterConstant: quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstant = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstant.property.constantType">constantType</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#constant_type \| QuicksightTopic#constant_type}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstant.property.singularConstant">singularConstant</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#singular_constant \| QuicksightTopic#singular_constant}. |

---

##### `constantType`<sup>Optional</sup> <a name="constantType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstant.property.constantType"></a>

```typescript
public readonly constantType: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#constant_type | QuicksightTopic#constant_type}.

---

##### `singularConstant`<sup>Optional</sup> <a name="singularConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstant.property.singularConstant"></a>

```typescript
public readonly singularConstant: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#singular_constant | QuicksightTopic#singular_constant}.

---

### QuicksightTopicDataSetsNamedEntities <a name="QuicksightTopicDataSetsNamedEntities" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntities"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntities.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSetsNamedEntities: quicksightTopic.QuicksightTopicDataSetsNamedEntities = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntities.property.definition">definition</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinition">QuicksightTopicDataSetsNamedEntitiesDefinition</a>[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#definition \| QuicksightTopic#definition}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntities.property.entityDescription">entityDescription</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#entity_description \| QuicksightTopic#entity_description}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntities.property.entityName">entityName</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#entity_name \| QuicksightTopic#entity_name}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntities.property.entitySynonyms">entitySynonyms</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#entity_synonyms \| QuicksightTopic#entity_synonyms}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntities.property.semanticEntityType">semanticEntityType</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityType">QuicksightTopicDataSetsNamedEntitiesSemanticEntityType</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#semantic_entity_type \| QuicksightTopic#semantic_entity_type}. |

---

##### `definition`<sup>Optional</sup> <a name="definition" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntities.property.definition"></a>

```typescript
public readonly definition: IResolvable | QuicksightTopicDataSetsNamedEntitiesDefinition[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinition">QuicksightTopicDataSetsNamedEntitiesDefinition</a>[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#definition | QuicksightTopic#definition}.

---

##### `entityDescription`<sup>Optional</sup> <a name="entityDescription" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntities.property.entityDescription"></a>

```typescript
public readonly entityDescription: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#entity_description | QuicksightTopic#entity_description}.

---

##### `entityName`<sup>Optional</sup> <a name="entityName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntities.property.entityName"></a>

```typescript
public readonly entityName: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#entity_name | QuicksightTopic#entity_name}.

---

##### `entitySynonyms`<sup>Optional</sup> <a name="entitySynonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntities.property.entitySynonyms"></a>

```typescript
public readonly entitySynonyms: string[];
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#entity_synonyms | QuicksightTopic#entity_synonyms}.

---

##### `semanticEntityType`<sup>Optional</sup> <a name="semanticEntityType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntities.property.semanticEntityType"></a>

```typescript
public readonly semanticEntityType: QuicksightTopicDataSetsNamedEntitiesSemanticEntityType;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityType">QuicksightTopicDataSetsNamedEntitiesSemanticEntityType</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#semantic_entity_type | QuicksightTopic#semantic_entity_type}.

---

### QuicksightTopicDataSetsNamedEntitiesDefinition <a name="QuicksightTopicDataSetsNamedEntitiesDefinition" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinition"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinition.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSetsNamedEntitiesDefinition: quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinition = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinition.property.fieldName">fieldName</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#field_name \| QuicksightTopic#field_name}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinition.property.metric">metric</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetric">QuicksightTopicDataSetsNamedEntitiesDefinitionMetric</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#metric \| QuicksightTopic#metric}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinition.property.propertyName">propertyName</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#property_name \| QuicksightTopic#property_name}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinition.property.propertyRole">propertyRole</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#property_role \| QuicksightTopic#property_role}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinition.property.propertyUsage">propertyUsage</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#property_usage \| QuicksightTopic#property_usage}. |

---

##### `fieldName`<sup>Optional</sup> <a name="fieldName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinition.property.fieldName"></a>

```typescript
public readonly fieldName: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#field_name | QuicksightTopic#field_name}.

---

##### `metric`<sup>Optional</sup> <a name="metric" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinition.property.metric"></a>

```typescript
public readonly metric: QuicksightTopicDataSetsNamedEntitiesDefinitionMetric;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetric">QuicksightTopicDataSetsNamedEntitiesDefinitionMetric</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#metric | QuicksightTopic#metric}.

---

##### `propertyName`<sup>Optional</sup> <a name="propertyName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinition.property.propertyName"></a>

```typescript
public readonly propertyName: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#property_name | QuicksightTopic#property_name}.

---

##### `propertyRole`<sup>Optional</sup> <a name="propertyRole" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinition.property.propertyRole"></a>

```typescript
public readonly propertyRole: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#property_role | QuicksightTopic#property_role}.

---

##### `propertyUsage`<sup>Optional</sup> <a name="propertyUsage" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinition.property.propertyUsage"></a>

```typescript
public readonly propertyUsage: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#property_usage | QuicksightTopic#property_usage}.

---

### QuicksightTopicDataSetsNamedEntitiesDefinitionMetric <a name="QuicksightTopicDataSetsNamedEntitiesDefinitionMetric" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetric"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetric.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSetsNamedEntitiesDefinitionMetric: quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetric = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetric.property.aggregation">aggregation</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#aggregation \| QuicksightTopic#aggregation}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetric.property.aggregationFunctionParameters">aggregationFunctionParameters</a></code> | <code>{[ key: string ]: string}</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#aggregation_function_parameters \| QuicksightTopic#aggregation_function_parameters}. |

---

##### `aggregation`<sup>Optional</sup> <a name="aggregation" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetric.property.aggregation"></a>

```typescript
public readonly aggregation: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#aggregation | QuicksightTopic#aggregation}.

---

##### `aggregationFunctionParameters`<sup>Optional</sup> <a name="aggregationFunctionParameters" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetric.property.aggregationFunctionParameters"></a>

```typescript
public readonly aggregationFunctionParameters: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#aggregation_function_parameters | QuicksightTopic#aggregation_function_parameters}.

---

### QuicksightTopicDataSetsNamedEntitiesSemanticEntityType <a name="QuicksightTopicDataSetsNamedEntitiesSemanticEntityType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityType.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicDataSetsNamedEntitiesSemanticEntityType: quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityType = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityType.property.subTypeName">subTypeName</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#sub_type_name \| QuicksightTopic#sub_type_name}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityType.property.typeName">typeName</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#type_name \| QuicksightTopic#type_name}. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityType.property.typeParameters">typeParameters</a></code> | <code>{[ key: string ]: string}</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#type_parameters \| QuicksightTopic#type_parameters}. |

---

##### `subTypeName`<sup>Optional</sup> <a name="subTypeName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityType.property.subTypeName"></a>

```typescript
public readonly subTypeName: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#sub_type_name | QuicksightTopic#sub_type_name}.

---

##### `typeName`<sup>Optional</sup> <a name="typeName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityType.property.typeName"></a>

```typescript
public readonly typeName: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#type_name | QuicksightTopic#type_name}.

---

##### `typeParameters`<sup>Optional</sup> <a name="typeParameters" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityType.property.typeParameters"></a>

```typescript
public readonly typeParameters: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#type_parameters | QuicksightTopic#type_parameters}.

---

### QuicksightTopicTags <a name="QuicksightTopicTags" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTags.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

const quicksightTopicTags: quicksightTopic.QuicksightTopicTags = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTags.property.key">key</a></code> | <code>string</code> | <p>Tag key.</p>. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTags.property.value">value</a></code> | <code>string</code> | <p>Tag value.</p>. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTags.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

<p>Tag key.</p>.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#key | QuicksightTopic#key}

---

##### `value`<sup>Optional</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTags.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

<p>Tag value.</p>.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.112.0/docs/resources/quicksight_topic#value | QuicksightTopic#value}

---

## Classes <a name="Classes" id="Classes"></a>

### QuicksightTopicConfigOptionsOutputReference <a name="QuicksightTopicConfigOptionsOutputReference" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicConfigOptionsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.resetQBusinessInsightsEnabled">resetQBusinessInsightsEnabled</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetQBusinessInsightsEnabled` <a name="resetQBusinessInsightsEnabled" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.resetQBusinessInsightsEnabled"></a>

```typescript
public resetQBusinessInsightsEnabled(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.property.qBusinessInsightsEnabledInput">qBusinessInsightsEnabledInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.property.qBusinessInsightsEnabled">qBusinessInsightsEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptions">QuicksightTopicConfigOptions</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `qBusinessInsightsEnabledInput`<sup>Optional</sup> <a name="qBusinessInsightsEnabledInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.property.qBusinessInsightsEnabledInput"></a>

```typescript
public readonly qBusinessInsightsEnabledInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `qBusinessInsightsEnabled`<sup>Required</sup> <a name="qBusinessInsightsEnabled" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.property.qBusinessInsightsEnabled"></a>

```typescript
public readonly qBusinessInsightsEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptionsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicConfigOptions;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicConfigOptions">QuicksightTopicConfigOptions</a>

---


### QuicksightTopicCustomInstructionsOutputReference <a name="QuicksightTopicCustomInstructionsOutputReference" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicCustomInstructionsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.resetCustomInstructionsString">resetCustomInstructionsString</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetCustomInstructionsString` <a name="resetCustomInstructionsString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.resetCustomInstructionsString"></a>

```typescript
public resetCustomInstructionsString(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.property.customInstructionsStringInput">customInstructionsStringInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.property.customInstructionsString">customInstructionsString</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructions">QuicksightTopicCustomInstructions</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `customInstructionsStringInput`<sup>Optional</sup> <a name="customInstructionsStringInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.property.customInstructionsStringInput"></a>

```typescript
public readonly customInstructionsStringInput: string;
```

- *Type:* string

---

##### `customInstructionsString`<sup>Required</sup> <a name="customInstructionsString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.property.customInstructionsString"></a>

```typescript
public readonly customInstructionsString: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructionsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicCustomInstructions;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicCustomInstructions">QuicksightTopicCustomInstructions</a>

---


### QuicksightTopicDataSetsCalculatedFieldsList <a name="QuicksightTopicDataSetsCalculatedFieldsList" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsList.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsList.get"></a>

```typescript
public get(index: number): QuicksightTopicDataSetsCalculatedFieldsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields">QuicksightTopicDataSetsCalculatedFields</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicDataSetsCalculatedFields[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields">QuicksightTopicDataSetsCalculatedFields</a>[]

---


### QuicksightTopicDataSetsCalculatedFieldsOutputReference <a name="QuicksightTopicDataSetsCalculatedFieldsOutputReference" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.putCellValueSynonyms">putCellValueSynonyms</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.putComparativeOrder">putComparativeOrder</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.putDefaultFormatting">putDefaultFormatting</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.putSemanticType">putSemanticType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetAggregation">resetAggregation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetAllowedAggregations">resetAllowedAggregations</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetCalculatedFieldDescription">resetCalculatedFieldDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetCalculatedFieldName">resetCalculatedFieldName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetCalculatedFieldSynonyms">resetCalculatedFieldSynonyms</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetCellValueSynonyms">resetCellValueSynonyms</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetColumnDataRole">resetColumnDataRole</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetComparativeOrder">resetComparativeOrder</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetDefaultFormatting">resetDefaultFormatting</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetDisableIndexing">resetDisableIndexing</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetExpression">resetExpression</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetIsIncludedInTopic">resetIsIncludedInTopic</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetNeverAggregateInFilter">resetNeverAggregateInFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetNonAdditive">resetNonAdditive</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetNotAllowedAggregations">resetNotAllowedAggregations</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetSemanticType">resetSemanticType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetTimeGranularity">resetTimeGranularity</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putCellValueSynonyms` <a name="putCellValueSynonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.putCellValueSynonyms"></a>

```typescript
public putCellValueSynonyms(value: IResolvable | QuicksightTopicDataSetsCalculatedFieldsCellValueSynonyms[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.putCellValueSynonyms.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsCellValueSynonyms">QuicksightTopicDataSetsCalculatedFieldsCellValueSynonyms</a>[]

---

##### `putComparativeOrder` <a name="putComparativeOrder" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.putComparativeOrder"></a>

```typescript
public putComparativeOrder(value: QuicksightTopicDataSetsCalculatedFieldsComparativeOrder): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.putComparativeOrder.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsComparativeOrder">QuicksightTopicDataSetsCalculatedFieldsComparativeOrder</a>

---

##### `putDefaultFormatting` <a name="putDefaultFormatting" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.putDefaultFormatting"></a>

```typescript
public putDefaultFormatting(value: QuicksightTopicDataSetsCalculatedFieldsDefaultFormatting): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.putDefaultFormatting.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormatting">QuicksightTopicDataSetsCalculatedFieldsDefaultFormatting</a>

---

##### `putSemanticType` <a name="putSemanticType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.putSemanticType"></a>

```typescript
public putSemanticType(value: QuicksightTopicDataSetsCalculatedFieldsSemanticType): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.putSemanticType.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsSemanticType">QuicksightTopicDataSetsCalculatedFieldsSemanticType</a>

---

##### `resetAggregation` <a name="resetAggregation" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetAggregation"></a>

```typescript
public resetAggregation(): void
```

##### `resetAllowedAggregations` <a name="resetAllowedAggregations" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetAllowedAggregations"></a>

```typescript
public resetAllowedAggregations(): void
```

##### `resetCalculatedFieldDescription` <a name="resetCalculatedFieldDescription" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetCalculatedFieldDescription"></a>

```typescript
public resetCalculatedFieldDescription(): void
```

##### `resetCalculatedFieldName` <a name="resetCalculatedFieldName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetCalculatedFieldName"></a>

```typescript
public resetCalculatedFieldName(): void
```

##### `resetCalculatedFieldSynonyms` <a name="resetCalculatedFieldSynonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetCalculatedFieldSynonyms"></a>

```typescript
public resetCalculatedFieldSynonyms(): void
```

##### `resetCellValueSynonyms` <a name="resetCellValueSynonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetCellValueSynonyms"></a>

```typescript
public resetCellValueSynonyms(): void
```

##### `resetColumnDataRole` <a name="resetColumnDataRole" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetColumnDataRole"></a>

```typescript
public resetColumnDataRole(): void
```

##### `resetComparativeOrder` <a name="resetComparativeOrder" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetComparativeOrder"></a>

```typescript
public resetComparativeOrder(): void
```

##### `resetDefaultFormatting` <a name="resetDefaultFormatting" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetDefaultFormatting"></a>

```typescript
public resetDefaultFormatting(): void
```

##### `resetDisableIndexing` <a name="resetDisableIndexing" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetDisableIndexing"></a>

```typescript
public resetDisableIndexing(): void
```

##### `resetExpression` <a name="resetExpression" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetExpression"></a>

```typescript
public resetExpression(): void
```

##### `resetIsIncludedInTopic` <a name="resetIsIncludedInTopic" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetIsIncludedInTopic"></a>

```typescript
public resetIsIncludedInTopic(): void
```

##### `resetNeverAggregateInFilter` <a name="resetNeverAggregateInFilter" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetNeverAggregateInFilter"></a>

```typescript
public resetNeverAggregateInFilter(): void
```

##### `resetNonAdditive` <a name="resetNonAdditive" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetNonAdditive"></a>

```typescript
public resetNonAdditive(): void
```

##### `resetNotAllowedAggregations` <a name="resetNotAllowedAggregations" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetNotAllowedAggregations"></a>

```typescript
public resetNotAllowedAggregations(): void
```

##### `resetSemanticType` <a name="resetSemanticType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetSemanticType"></a>

```typescript
public resetSemanticType(): void
```

##### `resetTimeGranularity` <a name="resetTimeGranularity" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.resetTimeGranularity"></a>

```typescript
public resetTimeGranularity(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.cellValueSynonyms">cellValueSynonyms</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsList">QuicksightTopicDataSetsColumnsCellValueSynonymsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.comparativeOrder">comparativeOrder</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference">QuicksightTopicDataSetsColumnsComparativeOrderOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.defaultFormatting">defaultFormatting</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference">QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.semanticType">semanticType</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference">QuicksightTopicDataSetsColumnsSemanticTypeOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.aggregationInput">aggregationInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.allowedAggregationsInput">allowedAggregationsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.calculatedFieldDescriptionInput">calculatedFieldDescriptionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.calculatedFieldNameInput">calculatedFieldNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.calculatedFieldSynonymsInput">calculatedFieldSynonymsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.cellValueSynonymsInput">cellValueSynonymsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsCellValueSynonyms">QuicksightTopicDataSetsCalculatedFieldsCellValueSynonyms</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.columnDataRoleInput">columnDataRoleInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.comparativeOrderInput">comparativeOrderInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsComparativeOrder">QuicksightTopicDataSetsCalculatedFieldsComparativeOrder</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.defaultFormattingInput">defaultFormattingInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormatting">QuicksightTopicDataSetsCalculatedFieldsDefaultFormatting</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.disableIndexingInput">disableIndexingInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.expressionInput">expressionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.isIncludedInTopicInput">isIncludedInTopicInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.neverAggregateInFilterInput">neverAggregateInFilterInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.nonAdditiveInput">nonAdditiveInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.notAllowedAggregationsInput">notAllowedAggregationsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.semanticTypeInput">semanticTypeInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsSemanticType">QuicksightTopicDataSetsCalculatedFieldsSemanticType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.timeGranularityInput">timeGranularityInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.aggregation">aggregation</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.allowedAggregations">allowedAggregations</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.calculatedFieldDescription">calculatedFieldDescription</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.calculatedFieldName">calculatedFieldName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.calculatedFieldSynonyms">calculatedFieldSynonyms</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.columnDataRole">columnDataRole</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.disableIndexing">disableIndexing</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.expression">expression</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.isIncludedInTopic">isIncludedInTopic</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.neverAggregateInFilter">neverAggregateInFilter</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.nonAdditive">nonAdditive</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.notAllowedAggregations">notAllowedAggregations</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.timeGranularity">timeGranularity</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields">QuicksightTopicDataSetsCalculatedFields</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `cellValueSynonyms`<sup>Required</sup> <a name="cellValueSynonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.cellValueSynonyms"></a>

```typescript
public readonly cellValueSynonyms: QuicksightTopicDataSetsColumnsCellValueSynonymsList;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsList">QuicksightTopicDataSetsColumnsCellValueSynonymsList</a>

---

##### `comparativeOrder`<sup>Required</sup> <a name="comparativeOrder" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.comparativeOrder"></a>

```typescript
public readonly comparativeOrder: QuicksightTopicDataSetsColumnsComparativeOrderOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference">QuicksightTopicDataSetsColumnsComparativeOrderOutputReference</a>

---

##### `defaultFormatting`<sup>Required</sup> <a name="defaultFormatting" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.defaultFormatting"></a>

```typescript
public readonly defaultFormatting: QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference">QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference</a>

---

##### `semanticType`<sup>Required</sup> <a name="semanticType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.semanticType"></a>

```typescript
public readonly semanticType: QuicksightTopicDataSetsColumnsSemanticTypeOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference">QuicksightTopicDataSetsColumnsSemanticTypeOutputReference</a>

---

##### `aggregationInput`<sup>Optional</sup> <a name="aggregationInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.aggregationInput"></a>

```typescript
public readonly aggregationInput: string;
```

- *Type:* string

---

##### `allowedAggregationsInput`<sup>Optional</sup> <a name="allowedAggregationsInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.allowedAggregationsInput"></a>

```typescript
public readonly allowedAggregationsInput: string[];
```

- *Type:* string[]

---

##### `calculatedFieldDescriptionInput`<sup>Optional</sup> <a name="calculatedFieldDescriptionInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.calculatedFieldDescriptionInput"></a>

```typescript
public readonly calculatedFieldDescriptionInput: string;
```

- *Type:* string

---

##### `calculatedFieldNameInput`<sup>Optional</sup> <a name="calculatedFieldNameInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.calculatedFieldNameInput"></a>

```typescript
public readonly calculatedFieldNameInput: string;
```

- *Type:* string

---

##### `calculatedFieldSynonymsInput`<sup>Optional</sup> <a name="calculatedFieldSynonymsInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.calculatedFieldSynonymsInput"></a>

```typescript
public readonly calculatedFieldSynonymsInput: string[];
```

- *Type:* string[]

---

##### `cellValueSynonymsInput`<sup>Optional</sup> <a name="cellValueSynonymsInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.cellValueSynonymsInput"></a>

```typescript
public readonly cellValueSynonymsInput: IResolvable | QuicksightTopicDataSetsCalculatedFieldsCellValueSynonyms[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsCellValueSynonyms">QuicksightTopicDataSetsCalculatedFieldsCellValueSynonyms</a>[]

---

##### `columnDataRoleInput`<sup>Optional</sup> <a name="columnDataRoleInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.columnDataRoleInput"></a>

```typescript
public readonly columnDataRoleInput: string;
```

- *Type:* string

---

##### `comparativeOrderInput`<sup>Optional</sup> <a name="comparativeOrderInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.comparativeOrderInput"></a>

```typescript
public readonly comparativeOrderInput: IResolvable | QuicksightTopicDataSetsCalculatedFieldsComparativeOrder;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsComparativeOrder">QuicksightTopicDataSetsCalculatedFieldsComparativeOrder</a>

---

##### `defaultFormattingInput`<sup>Optional</sup> <a name="defaultFormattingInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.defaultFormattingInput"></a>

```typescript
public readonly defaultFormattingInput: IResolvable | QuicksightTopicDataSetsCalculatedFieldsDefaultFormatting;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsDefaultFormatting">QuicksightTopicDataSetsCalculatedFieldsDefaultFormatting</a>

---

##### `disableIndexingInput`<sup>Optional</sup> <a name="disableIndexingInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.disableIndexingInput"></a>

```typescript
public readonly disableIndexingInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `expressionInput`<sup>Optional</sup> <a name="expressionInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.expressionInput"></a>

```typescript
public readonly expressionInput: string;
```

- *Type:* string

---

##### `isIncludedInTopicInput`<sup>Optional</sup> <a name="isIncludedInTopicInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.isIncludedInTopicInput"></a>

```typescript
public readonly isIncludedInTopicInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `neverAggregateInFilterInput`<sup>Optional</sup> <a name="neverAggregateInFilterInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.neverAggregateInFilterInput"></a>

```typescript
public readonly neverAggregateInFilterInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `nonAdditiveInput`<sup>Optional</sup> <a name="nonAdditiveInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.nonAdditiveInput"></a>

```typescript
public readonly nonAdditiveInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `notAllowedAggregationsInput`<sup>Optional</sup> <a name="notAllowedAggregationsInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.notAllowedAggregationsInput"></a>

```typescript
public readonly notAllowedAggregationsInput: string[];
```

- *Type:* string[]

---

##### `semanticTypeInput`<sup>Optional</sup> <a name="semanticTypeInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.semanticTypeInput"></a>

```typescript
public readonly semanticTypeInput: IResolvable | QuicksightTopicDataSetsCalculatedFieldsSemanticType;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsSemanticType">QuicksightTopicDataSetsCalculatedFieldsSemanticType</a>

---

##### `timeGranularityInput`<sup>Optional</sup> <a name="timeGranularityInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.timeGranularityInput"></a>

```typescript
public readonly timeGranularityInput: string;
```

- *Type:* string

---

##### `aggregation`<sup>Required</sup> <a name="aggregation" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.aggregation"></a>

```typescript
public readonly aggregation: string;
```

- *Type:* string

---

##### `allowedAggregations`<sup>Required</sup> <a name="allowedAggregations" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.allowedAggregations"></a>

```typescript
public readonly allowedAggregations: string[];
```

- *Type:* string[]

---

##### `calculatedFieldDescription`<sup>Required</sup> <a name="calculatedFieldDescription" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.calculatedFieldDescription"></a>

```typescript
public readonly calculatedFieldDescription: string;
```

- *Type:* string

---

##### `calculatedFieldName`<sup>Required</sup> <a name="calculatedFieldName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.calculatedFieldName"></a>

```typescript
public readonly calculatedFieldName: string;
```

- *Type:* string

---

##### `calculatedFieldSynonyms`<sup>Required</sup> <a name="calculatedFieldSynonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.calculatedFieldSynonyms"></a>

```typescript
public readonly calculatedFieldSynonyms: string[];
```

- *Type:* string[]

---

##### `columnDataRole`<sup>Required</sup> <a name="columnDataRole" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.columnDataRole"></a>

```typescript
public readonly columnDataRole: string;
```

- *Type:* string

---

##### `disableIndexing`<sup>Required</sup> <a name="disableIndexing" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.disableIndexing"></a>

```typescript
public readonly disableIndexing: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `expression`<sup>Required</sup> <a name="expression" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.expression"></a>

```typescript
public readonly expression: string;
```

- *Type:* string

---

##### `isIncludedInTopic`<sup>Required</sup> <a name="isIncludedInTopic" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.isIncludedInTopic"></a>

```typescript
public readonly isIncludedInTopic: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `neverAggregateInFilter`<sup>Required</sup> <a name="neverAggregateInFilter" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.neverAggregateInFilter"></a>

```typescript
public readonly neverAggregateInFilter: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `nonAdditive`<sup>Required</sup> <a name="nonAdditive" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.nonAdditive"></a>

```typescript
public readonly nonAdditive: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `notAllowedAggregations`<sup>Required</sup> <a name="notAllowedAggregations" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.notAllowedAggregations"></a>

```typescript
public readonly notAllowedAggregations: string[];
```

- *Type:* string[]

---

##### `timeGranularity`<sup>Required</sup> <a name="timeGranularity" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.timeGranularity"></a>

```typescript
public readonly timeGranularity: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicDataSetsCalculatedFields;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields">QuicksightTopicDataSetsCalculatedFields</a>

---


### QuicksightTopicDataSetsColumnsCellValueSynonymsList <a name="QuicksightTopicDataSetsColumnsCellValueSynonymsList" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsList.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsList.get"></a>

```typescript
public get(index: number): QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonyms">QuicksightTopicDataSetsColumnsCellValueSynonyms</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicDataSetsColumnsCellValueSynonyms[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonyms">QuicksightTopicDataSetsColumnsCellValueSynonyms</a>[]

---


### QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference <a name="QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.resetCellValue">resetCellValue</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.resetSynonyms">resetSynonyms</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetCellValue` <a name="resetCellValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.resetCellValue"></a>

```typescript
public resetCellValue(): void
```

##### `resetSynonyms` <a name="resetSynonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.resetSynonyms"></a>

```typescript
public resetSynonyms(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.property.cellValueInput">cellValueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.property.synonymsInput">synonymsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.property.cellValue">cellValue</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.property.synonyms">synonyms</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonyms">QuicksightTopicDataSetsColumnsCellValueSynonyms</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `cellValueInput`<sup>Optional</sup> <a name="cellValueInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.property.cellValueInput"></a>

```typescript
public readonly cellValueInput: string;
```

- *Type:* string

---

##### `synonymsInput`<sup>Optional</sup> <a name="synonymsInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.property.synonymsInput"></a>

```typescript
public readonly synonymsInput: string[];
```

- *Type:* string[]

---

##### `cellValue`<sup>Required</sup> <a name="cellValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.property.cellValue"></a>

```typescript
public readonly cellValue: string;
```

- *Type:* string

---

##### `synonyms`<sup>Required</sup> <a name="synonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.property.synonyms"></a>

```typescript
public readonly synonyms: string[];
```

- *Type:* string[]

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicDataSetsColumnsCellValueSynonyms;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonyms">QuicksightTopicDataSetsColumnsCellValueSynonyms</a>

---


### QuicksightTopicDataSetsColumnsComparativeOrderOutputReference <a name="QuicksightTopicDataSetsColumnsComparativeOrderOutputReference" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.resetSpecifedOrder">resetSpecifedOrder</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.resetTreatUndefinedSpecifiedValues">resetTreatUndefinedSpecifiedValues</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.resetUseOrdering">resetUseOrdering</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetSpecifedOrder` <a name="resetSpecifedOrder" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.resetSpecifedOrder"></a>

```typescript
public resetSpecifedOrder(): void
```

##### `resetTreatUndefinedSpecifiedValues` <a name="resetTreatUndefinedSpecifiedValues" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.resetTreatUndefinedSpecifiedValues"></a>

```typescript
public resetTreatUndefinedSpecifiedValues(): void
```

##### `resetUseOrdering` <a name="resetUseOrdering" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.resetUseOrdering"></a>

```typescript
public resetUseOrdering(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.property.specifedOrderInput">specifedOrderInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.property.treatUndefinedSpecifiedValuesInput">treatUndefinedSpecifiedValuesInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.property.useOrderingInput">useOrderingInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.property.specifedOrder">specifedOrder</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.property.treatUndefinedSpecifiedValues">treatUndefinedSpecifiedValues</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.property.useOrdering">useOrdering</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrder">QuicksightTopicDataSetsColumnsComparativeOrder</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `specifedOrderInput`<sup>Optional</sup> <a name="specifedOrderInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.property.specifedOrderInput"></a>

```typescript
public readonly specifedOrderInput: string[];
```

- *Type:* string[]

---

##### `treatUndefinedSpecifiedValuesInput`<sup>Optional</sup> <a name="treatUndefinedSpecifiedValuesInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.property.treatUndefinedSpecifiedValuesInput"></a>

```typescript
public readonly treatUndefinedSpecifiedValuesInput: string;
```

- *Type:* string

---

##### `useOrderingInput`<sup>Optional</sup> <a name="useOrderingInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.property.useOrderingInput"></a>

```typescript
public readonly useOrderingInput: string;
```

- *Type:* string

---

##### `specifedOrder`<sup>Required</sup> <a name="specifedOrder" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.property.specifedOrder"></a>

```typescript
public readonly specifedOrder: string[];
```

- *Type:* string[]

---

##### `treatUndefinedSpecifiedValues`<sup>Required</sup> <a name="treatUndefinedSpecifiedValues" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.property.treatUndefinedSpecifiedValues"></a>

```typescript
public readonly treatUndefinedSpecifiedValues: string;
```

- *Type:* string

---

##### `useOrdering`<sup>Required</sup> <a name="useOrdering" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.property.useOrdering"></a>

```typescript
public readonly useOrdering: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicDataSetsColumnsComparativeOrder;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrder">QuicksightTopicDataSetsColumnsComparativeOrder</a>

---


### QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference <a name="QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.resetPrefix">resetPrefix</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.resetSuffix">resetSuffix</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetPrefix` <a name="resetPrefix" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.resetPrefix"></a>

```typescript
public resetPrefix(): void
```

##### `resetSuffix` <a name="resetSuffix" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.resetSuffix"></a>

```typescript
public resetSuffix(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.property.prefixInput">prefixInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.property.suffixInput">suffixInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.property.prefix">prefix</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.property.suffix">suffix</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormat">QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormat</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `prefixInput`<sup>Optional</sup> <a name="prefixInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.property.prefixInput"></a>

```typescript
public readonly prefixInput: string;
```

- *Type:* string

---

##### `suffixInput`<sup>Optional</sup> <a name="suffixInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.property.suffixInput"></a>

```typescript
public readonly suffixInput: string;
```

- *Type:* string

---

##### `prefix`<sup>Required</sup> <a name="prefix" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.property.prefix"></a>

```typescript
public readonly prefix: string;
```

- *Type:* string

---

##### `suffix`<sup>Required</sup> <a name="suffix" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.property.suffix"></a>

```typescript
public readonly suffix: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormat;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormat">QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormat</a>

---


### QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference <a name="QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.putNegativeFormat">putNegativeFormat</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.resetBlankCellFormat">resetBlankCellFormat</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.resetCurrencySymbol">resetCurrencySymbol</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.resetDateFormat">resetDateFormat</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.resetDecimalSeparator">resetDecimalSeparator</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.resetFractionDigits">resetFractionDigits</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.resetGroupingSeparator">resetGroupingSeparator</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.resetNegativeFormat">resetNegativeFormat</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.resetPrefix">resetPrefix</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.resetSuffix">resetSuffix</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.resetUnitScaler">resetUnitScaler</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.resetUseBlankCellFormat">resetUseBlankCellFormat</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.resetUseGrouping">resetUseGrouping</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putNegativeFormat` <a name="putNegativeFormat" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.putNegativeFormat"></a>

```typescript
public putNegativeFormat(value: QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormat): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.putNegativeFormat.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormat">QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormat</a>

---

##### `resetBlankCellFormat` <a name="resetBlankCellFormat" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.resetBlankCellFormat"></a>

```typescript
public resetBlankCellFormat(): void
```

##### `resetCurrencySymbol` <a name="resetCurrencySymbol" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.resetCurrencySymbol"></a>

```typescript
public resetCurrencySymbol(): void
```

##### `resetDateFormat` <a name="resetDateFormat" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.resetDateFormat"></a>

```typescript
public resetDateFormat(): void
```

##### `resetDecimalSeparator` <a name="resetDecimalSeparator" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.resetDecimalSeparator"></a>

```typescript
public resetDecimalSeparator(): void
```

##### `resetFractionDigits` <a name="resetFractionDigits" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.resetFractionDigits"></a>

```typescript
public resetFractionDigits(): void
```

##### `resetGroupingSeparator` <a name="resetGroupingSeparator" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.resetGroupingSeparator"></a>

```typescript
public resetGroupingSeparator(): void
```

##### `resetNegativeFormat` <a name="resetNegativeFormat" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.resetNegativeFormat"></a>

```typescript
public resetNegativeFormat(): void
```

##### `resetPrefix` <a name="resetPrefix" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.resetPrefix"></a>

```typescript
public resetPrefix(): void
```

##### `resetSuffix` <a name="resetSuffix" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.resetSuffix"></a>

```typescript
public resetSuffix(): void
```

##### `resetUnitScaler` <a name="resetUnitScaler" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.resetUnitScaler"></a>

```typescript
public resetUnitScaler(): void
```

##### `resetUseBlankCellFormat` <a name="resetUseBlankCellFormat" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.resetUseBlankCellFormat"></a>

```typescript
public resetUseBlankCellFormat(): void
```

##### `resetUseGrouping` <a name="resetUseGrouping" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.resetUseGrouping"></a>

```typescript
public resetUseGrouping(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.negativeFormat">negativeFormat</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference">QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.blankCellFormatInput">blankCellFormatInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.currencySymbolInput">currencySymbolInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.dateFormatInput">dateFormatInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.decimalSeparatorInput">decimalSeparatorInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.fractionDigitsInput">fractionDigitsInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.groupingSeparatorInput">groupingSeparatorInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.negativeFormatInput">negativeFormatInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormat">QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormat</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.prefixInput">prefixInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.suffixInput">suffixInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.unitScalerInput">unitScalerInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.useBlankCellFormatInput">useBlankCellFormatInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.useGroupingInput">useGroupingInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.blankCellFormat">blankCellFormat</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.currencySymbol">currencySymbol</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.dateFormat">dateFormat</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.decimalSeparator">decimalSeparator</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.fractionDigits">fractionDigits</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.groupingSeparator">groupingSeparator</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.prefix">prefix</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.suffix">suffix</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.unitScaler">unitScaler</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.useBlankCellFormat">useBlankCellFormat</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.useGrouping">useGrouping</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions">QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `negativeFormat`<sup>Required</sup> <a name="negativeFormat" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.negativeFormat"></a>

```typescript
public readonly negativeFormat: QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference">QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormatOutputReference</a>

---

##### `blankCellFormatInput`<sup>Optional</sup> <a name="blankCellFormatInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.blankCellFormatInput"></a>

```typescript
public readonly blankCellFormatInput: string;
```

- *Type:* string

---

##### `currencySymbolInput`<sup>Optional</sup> <a name="currencySymbolInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.currencySymbolInput"></a>

```typescript
public readonly currencySymbolInput: string;
```

- *Type:* string

---

##### `dateFormatInput`<sup>Optional</sup> <a name="dateFormatInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.dateFormatInput"></a>

```typescript
public readonly dateFormatInput: string;
```

- *Type:* string

---

##### `decimalSeparatorInput`<sup>Optional</sup> <a name="decimalSeparatorInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.decimalSeparatorInput"></a>

```typescript
public readonly decimalSeparatorInput: string;
```

- *Type:* string

---

##### `fractionDigitsInput`<sup>Optional</sup> <a name="fractionDigitsInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.fractionDigitsInput"></a>

```typescript
public readonly fractionDigitsInput: number;
```

- *Type:* number

---

##### `groupingSeparatorInput`<sup>Optional</sup> <a name="groupingSeparatorInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.groupingSeparatorInput"></a>

```typescript
public readonly groupingSeparatorInput: string;
```

- *Type:* string

---

##### `negativeFormatInput`<sup>Optional</sup> <a name="negativeFormatInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.negativeFormatInput"></a>

```typescript
public readonly negativeFormatInput: IResolvable | QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormat;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormat">QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsNegativeFormat</a>

---

##### `prefixInput`<sup>Optional</sup> <a name="prefixInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.prefixInput"></a>

```typescript
public readonly prefixInput: string;
```

- *Type:* string

---

##### `suffixInput`<sup>Optional</sup> <a name="suffixInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.suffixInput"></a>

```typescript
public readonly suffixInput: string;
```

- *Type:* string

---

##### `unitScalerInput`<sup>Optional</sup> <a name="unitScalerInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.unitScalerInput"></a>

```typescript
public readonly unitScalerInput: string;
```

- *Type:* string

---

##### `useBlankCellFormatInput`<sup>Optional</sup> <a name="useBlankCellFormatInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.useBlankCellFormatInput"></a>

```typescript
public readonly useBlankCellFormatInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `useGroupingInput`<sup>Optional</sup> <a name="useGroupingInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.useGroupingInput"></a>

```typescript
public readonly useGroupingInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `blankCellFormat`<sup>Required</sup> <a name="blankCellFormat" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.blankCellFormat"></a>

```typescript
public readonly blankCellFormat: string;
```

- *Type:* string

---

##### `currencySymbol`<sup>Required</sup> <a name="currencySymbol" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.currencySymbol"></a>

```typescript
public readonly currencySymbol: string;
```

- *Type:* string

---

##### `dateFormat`<sup>Required</sup> <a name="dateFormat" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.dateFormat"></a>

```typescript
public readonly dateFormat: string;
```

- *Type:* string

---

##### `decimalSeparator`<sup>Required</sup> <a name="decimalSeparator" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.decimalSeparator"></a>

```typescript
public readonly decimalSeparator: string;
```

- *Type:* string

---

##### `fractionDigits`<sup>Required</sup> <a name="fractionDigits" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.fractionDigits"></a>

```typescript
public readonly fractionDigits: number;
```

- *Type:* number

---

##### `groupingSeparator`<sup>Required</sup> <a name="groupingSeparator" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.groupingSeparator"></a>

```typescript
public readonly groupingSeparator: string;
```

- *Type:* string

---

##### `prefix`<sup>Required</sup> <a name="prefix" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.prefix"></a>

```typescript
public readonly prefix: string;
```

- *Type:* string

---

##### `suffix`<sup>Required</sup> <a name="suffix" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.suffix"></a>

```typescript
public readonly suffix: string;
```

- *Type:* string

---

##### `unitScaler`<sup>Required</sup> <a name="unitScaler" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.unitScaler"></a>

```typescript
public readonly unitScaler: string;
```

- *Type:* string

---

##### `useBlankCellFormat`<sup>Required</sup> <a name="useBlankCellFormat" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.useBlankCellFormat"></a>

```typescript
public readonly useBlankCellFormat: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `useGrouping`<sup>Required</sup> <a name="useGrouping" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.useGrouping"></a>

```typescript
public readonly useGrouping: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions">QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions</a>

---


### QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference <a name="QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.putDisplayFormatOptions">putDisplayFormatOptions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.resetDisplayFormat">resetDisplayFormat</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.resetDisplayFormatOptions">resetDisplayFormatOptions</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putDisplayFormatOptions` <a name="putDisplayFormatOptions" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.putDisplayFormatOptions"></a>

```typescript
public putDisplayFormatOptions(value: QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.putDisplayFormatOptions.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions">QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions</a>

---

##### `resetDisplayFormat` <a name="resetDisplayFormat" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.resetDisplayFormat"></a>

```typescript
public resetDisplayFormat(): void
```

##### `resetDisplayFormatOptions` <a name="resetDisplayFormatOptions" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.resetDisplayFormatOptions"></a>

```typescript
public resetDisplayFormatOptions(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.property.displayFormatOptions">displayFormatOptions</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference">QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.property.displayFormatInput">displayFormatInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.property.displayFormatOptionsInput">displayFormatOptionsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions">QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.property.displayFormat">displayFormat</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormatting">QuicksightTopicDataSetsColumnsDefaultFormatting</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `displayFormatOptions`<sup>Required</sup> <a name="displayFormatOptions" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.property.displayFormatOptions"></a>

```typescript
public readonly displayFormatOptions: QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference">QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptionsOutputReference</a>

---

##### `displayFormatInput`<sup>Optional</sup> <a name="displayFormatInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.property.displayFormatInput"></a>

```typescript
public readonly displayFormatInput: string;
```

- *Type:* string

---

##### `displayFormatOptionsInput`<sup>Optional</sup> <a name="displayFormatOptionsInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.property.displayFormatOptionsInput"></a>

```typescript
public readonly displayFormatOptionsInput: IResolvable | QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions">QuicksightTopicDataSetsColumnsDefaultFormattingDisplayFormatOptions</a>

---

##### `displayFormat`<sup>Required</sup> <a name="displayFormat" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.property.displayFormat"></a>

```typescript
public readonly displayFormat: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicDataSetsColumnsDefaultFormatting;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormatting">QuicksightTopicDataSetsColumnsDefaultFormatting</a>

---


### QuicksightTopicDataSetsColumnsList <a name="QuicksightTopicDataSetsColumnsList" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsList.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicDataSetsColumnsList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsList.get"></a>

```typescript
public get(index: number): QuicksightTopicDataSetsColumnsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns">QuicksightTopicDataSetsColumns</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicDataSetsColumns[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns">QuicksightTopicDataSetsColumns</a>[]

---


### QuicksightTopicDataSetsColumnsOutputReference <a name="QuicksightTopicDataSetsColumnsOutputReference" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.putCellValueSynonyms">putCellValueSynonyms</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.putComparativeOrder">putComparativeOrder</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.putDefaultFormatting">putDefaultFormatting</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.putSemanticType">putSemanticType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetAggregation">resetAggregation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetAllowedAggregations">resetAllowedAggregations</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetCellValueSynonyms">resetCellValueSynonyms</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetColumnDataRole">resetColumnDataRole</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetColumnDescription">resetColumnDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetColumnFriendlyName">resetColumnFriendlyName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetColumnName">resetColumnName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetColumnSynonyms">resetColumnSynonyms</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetComparativeOrder">resetComparativeOrder</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetDefaultFormatting">resetDefaultFormatting</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetDisableIndexing">resetDisableIndexing</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetIsIncludedInTopic">resetIsIncludedInTopic</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetNeverAggregateInFilter">resetNeverAggregateInFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetNonAdditive">resetNonAdditive</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetNotAllowedAggregations">resetNotAllowedAggregations</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetSemanticType">resetSemanticType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetTimeGranularity">resetTimeGranularity</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putCellValueSynonyms` <a name="putCellValueSynonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.putCellValueSynonyms"></a>

```typescript
public putCellValueSynonyms(value: IResolvable | QuicksightTopicDataSetsColumnsCellValueSynonyms[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.putCellValueSynonyms.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonyms">QuicksightTopicDataSetsColumnsCellValueSynonyms</a>[]

---

##### `putComparativeOrder` <a name="putComparativeOrder" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.putComparativeOrder"></a>

```typescript
public putComparativeOrder(value: QuicksightTopicDataSetsColumnsComparativeOrder): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.putComparativeOrder.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrder">QuicksightTopicDataSetsColumnsComparativeOrder</a>

---

##### `putDefaultFormatting` <a name="putDefaultFormatting" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.putDefaultFormatting"></a>

```typescript
public putDefaultFormatting(value: QuicksightTopicDataSetsColumnsDefaultFormatting): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.putDefaultFormatting.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormatting">QuicksightTopicDataSetsColumnsDefaultFormatting</a>

---

##### `putSemanticType` <a name="putSemanticType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.putSemanticType"></a>

```typescript
public putSemanticType(value: QuicksightTopicDataSetsColumnsSemanticType): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.putSemanticType.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticType">QuicksightTopicDataSetsColumnsSemanticType</a>

---

##### `resetAggregation` <a name="resetAggregation" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetAggregation"></a>

```typescript
public resetAggregation(): void
```

##### `resetAllowedAggregations` <a name="resetAllowedAggregations" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetAllowedAggregations"></a>

```typescript
public resetAllowedAggregations(): void
```

##### `resetCellValueSynonyms` <a name="resetCellValueSynonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetCellValueSynonyms"></a>

```typescript
public resetCellValueSynonyms(): void
```

##### `resetColumnDataRole` <a name="resetColumnDataRole" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetColumnDataRole"></a>

```typescript
public resetColumnDataRole(): void
```

##### `resetColumnDescription` <a name="resetColumnDescription" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetColumnDescription"></a>

```typescript
public resetColumnDescription(): void
```

##### `resetColumnFriendlyName` <a name="resetColumnFriendlyName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetColumnFriendlyName"></a>

```typescript
public resetColumnFriendlyName(): void
```

##### `resetColumnName` <a name="resetColumnName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetColumnName"></a>

```typescript
public resetColumnName(): void
```

##### `resetColumnSynonyms` <a name="resetColumnSynonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetColumnSynonyms"></a>

```typescript
public resetColumnSynonyms(): void
```

##### `resetComparativeOrder` <a name="resetComparativeOrder" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetComparativeOrder"></a>

```typescript
public resetComparativeOrder(): void
```

##### `resetDefaultFormatting` <a name="resetDefaultFormatting" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetDefaultFormatting"></a>

```typescript
public resetDefaultFormatting(): void
```

##### `resetDisableIndexing` <a name="resetDisableIndexing" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetDisableIndexing"></a>

```typescript
public resetDisableIndexing(): void
```

##### `resetIsIncludedInTopic` <a name="resetIsIncludedInTopic" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetIsIncludedInTopic"></a>

```typescript
public resetIsIncludedInTopic(): void
```

##### `resetNeverAggregateInFilter` <a name="resetNeverAggregateInFilter" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetNeverAggregateInFilter"></a>

```typescript
public resetNeverAggregateInFilter(): void
```

##### `resetNonAdditive` <a name="resetNonAdditive" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetNonAdditive"></a>

```typescript
public resetNonAdditive(): void
```

##### `resetNotAllowedAggregations` <a name="resetNotAllowedAggregations" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetNotAllowedAggregations"></a>

```typescript
public resetNotAllowedAggregations(): void
```

##### `resetSemanticType` <a name="resetSemanticType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetSemanticType"></a>

```typescript
public resetSemanticType(): void
```

##### `resetTimeGranularity` <a name="resetTimeGranularity" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.resetTimeGranularity"></a>

```typescript
public resetTimeGranularity(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.cellValueSynonyms">cellValueSynonyms</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsList">QuicksightTopicDataSetsColumnsCellValueSynonymsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.comparativeOrder">comparativeOrder</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference">QuicksightTopicDataSetsColumnsComparativeOrderOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.defaultFormatting">defaultFormatting</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference">QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.semanticType">semanticType</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference">QuicksightTopicDataSetsColumnsSemanticTypeOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.aggregationInput">aggregationInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.allowedAggregationsInput">allowedAggregationsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.cellValueSynonymsInput">cellValueSynonymsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonyms">QuicksightTopicDataSetsColumnsCellValueSynonyms</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.columnDataRoleInput">columnDataRoleInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.columnDescriptionInput">columnDescriptionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.columnFriendlyNameInput">columnFriendlyNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.columnNameInput">columnNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.columnSynonymsInput">columnSynonymsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.comparativeOrderInput">comparativeOrderInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrder">QuicksightTopicDataSetsColumnsComparativeOrder</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.defaultFormattingInput">defaultFormattingInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormatting">QuicksightTopicDataSetsColumnsDefaultFormatting</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.disableIndexingInput">disableIndexingInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.isIncludedInTopicInput">isIncludedInTopicInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.neverAggregateInFilterInput">neverAggregateInFilterInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.nonAdditiveInput">nonAdditiveInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.notAllowedAggregationsInput">notAllowedAggregationsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.semanticTypeInput">semanticTypeInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticType">QuicksightTopicDataSetsColumnsSemanticType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.timeGranularityInput">timeGranularityInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.aggregation">aggregation</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.allowedAggregations">allowedAggregations</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.columnDataRole">columnDataRole</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.columnDescription">columnDescription</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.columnFriendlyName">columnFriendlyName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.columnName">columnName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.columnSynonyms">columnSynonyms</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.disableIndexing">disableIndexing</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.isIncludedInTopic">isIncludedInTopic</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.neverAggregateInFilter">neverAggregateInFilter</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.nonAdditive">nonAdditive</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.notAllowedAggregations">notAllowedAggregations</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.timeGranularity">timeGranularity</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns">QuicksightTopicDataSetsColumns</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `cellValueSynonyms`<sup>Required</sup> <a name="cellValueSynonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.cellValueSynonyms"></a>

```typescript
public readonly cellValueSynonyms: QuicksightTopicDataSetsColumnsCellValueSynonymsList;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonymsList">QuicksightTopicDataSetsColumnsCellValueSynonymsList</a>

---

##### `comparativeOrder`<sup>Required</sup> <a name="comparativeOrder" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.comparativeOrder"></a>

```typescript
public readonly comparativeOrder: QuicksightTopicDataSetsColumnsComparativeOrderOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrderOutputReference">QuicksightTopicDataSetsColumnsComparativeOrderOutputReference</a>

---

##### `defaultFormatting`<sup>Required</sup> <a name="defaultFormatting" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.defaultFormatting"></a>

```typescript
public readonly defaultFormatting: QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference">QuicksightTopicDataSetsColumnsDefaultFormattingOutputReference</a>

---

##### `semanticType`<sup>Required</sup> <a name="semanticType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.semanticType"></a>

```typescript
public readonly semanticType: QuicksightTopicDataSetsColumnsSemanticTypeOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference">QuicksightTopicDataSetsColumnsSemanticTypeOutputReference</a>

---

##### `aggregationInput`<sup>Optional</sup> <a name="aggregationInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.aggregationInput"></a>

```typescript
public readonly aggregationInput: string;
```

- *Type:* string

---

##### `allowedAggregationsInput`<sup>Optional</sup> <a name="allowedAggregationsInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.allowedAggregationsInput"></a>

```typescript
public readonly allowedAggregationsInput: string[];
```

- *Type:* string[]

---

##### `cellValueSynonymsInput`<sup>Optional</sup> <a name="cellValueSynonymsInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.cellValueSynonymsInput"></a>

```typescript
public readonly cellValueSynonymsInput: IResolvable | QuicksightTopicDataSetsColumnsCellValueSynonyms[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsCellValueSynonyms">QuicksightTopicDataSetsColumnsCellValueSynonyms</a>[]

---

##### `columnDataRoleInput`<sup>Optional</sup> <a name="columnDataRoleInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.columnDataRoleInput"></a>

```typescript
public readonly columnDataRoleInput: string;
```

- *Type:* string

---

##### `columnDescriptionInput`<sup>Optional</sup> <a name="columnDescriptionInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.columnDescriptionInput"></a>

```typescript
public readonly columnDescriptionInput: string;
```

- *Type:* string

---

##### `columnFriendlyNameInput`<sup>Optional</sup> <a name="columnFriendlyNameInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.columnFriendlyNameInput"></a>

```typescript
public readonly columnFriendlyNameInput: string;
```

- *Type:* string

---

##### `columnNameInput`<sup>Optional</sup> <a name="columnNameInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.columnNameInput"></a>

```typescript
public readonly columnNameInput: string;
```

- *Type:* string

---

##### `columnSynonymsInput`<sup>Optional</sup> <a name="columnSynonymsInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.columnSynonymsInput"></a>

```typescript
public readonly columnSynonymsInput: string[];
```

- *Type:* string[]

---

##### `comparativeOrderInput`<sup>Optional</sup> <a name="comparativeOrderInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.comparativeOrderInput"></a>

```typescript
public readonly comparativeOrderInput: IResolvable | QuicksightTopicDataSetsColumnsComparativeOrder;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsComparativeOrder">QuicksightTopicDataSetsColumnsComparativeOrder</a>

---

##### `defaultFormattingInput`<sup>Optional</sup> <a name="defaultFormattingInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.defaultFormattingInput"></a>

```typescript
public readonly defaultFormattingInput: IResolvable | QuicksightTopicDataSetsColumnsDefaultFormatting;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsDefaultFormatting">QuicksightTopicDataSetsColumnsDefaultFormatting</a>

---

##### `disableIndexingInput`<sup>Optional</sup> <a name="disableIndexingInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.disableIndexingInput"></a>

```typescript
public readonly disableIndexingInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `isIncludedInTopicInput`<sup>Optional</sup> <a name="isIncludedInTopicInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.isIncludedInTopicInput"></a>

```typescript
public readonly isIncludedInTopicInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `neverAggregateInFilterInput`<sup>Optional</sup> <a name="neverAggregateInFilterInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.neverAggregateInFilterInput"></a>

```typescript
public readonly neverAggregateInFilterInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `nonAdditiveInput`<sup>Optional</sup> <a name="nonAdditiveInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.nonAdditiveInput"></a>

```typescript
public readonly nonAdditiveInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `notAllowedAggregationsInput`<sup>Optional</sup> <a name="notAllowedAggregationsInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.notAllowedAggregationsInput"></a>

```typescript
public readonly notAllowedAggregationsInput: string[];
```

- *Type:* string[]

---

##### `semanticTypeInput`<sup>Optional</sup> <a name="semanticTypeInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.semanticTypeInput"></a>

```typescript
public readonly semanticTypeInput: IResolvable | QuicksightTopicDataSetsColumnsSemanticType;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticType">QuicksightTopicDataSetsColumnsSemanticType</a>

---

##### `timeGranularityInput`<sup>Optional</sup> <a name="timeGranularityInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.timeGranularityInput"></a>

```typescript
public readonly timeGranularityInput: string;
```

- *Type:* string

---

##### `aggregation`<sup>Required</sup> <a name="aggregation" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.aggregation"></a>

```typescript
public readonly aggregation: string;
```

- *Type:* string

---

##### `allowedAggregations`<sup>Required</sup> <a name="allowedAggregations" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.allowedAggregations"></a>

```typescript
public readonly allowedAggregations: string[];
```

- *Type:* string[]

---

##### `columnDataRole`<sup>Required</sup> <a name="columnDataRole" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.columnDataRole"></a>

```typescript
public readonly columnDataRole: string;
```

- *Type:* string

---

##### `columnDescription`<sup>Required</sup> <a name="columnDescription" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.columnDescription"></a>

```typescript
public readonly columnDescription: string;
```

- *Type:* string

---

##### `columnFriendlyName`<sup>Required</sup> <a name="columnFriendlyName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.columnFriendlyName"></a>

```typescript
public readonly columnFriendlyName: string;
```

- *Type:* string

---

##### `columnName`<sup>Required</sup> <a name="columnName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.columnName"></a>

```typescript
public readonly columnName: string;
```

- *Type:* string

---

##### `columnSynonyms`<sup>Required</sup> <a name="columnSynonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.columnSynonyms"></a>

```typescript
public readonly columnSynonyms: string[];
```

- *Type:* string[]

---

##### `disableIndexing`<sup>Required</sup> <a name="disableIndexing" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.disableIndexing"></a>

```typescript
public readonly disableIndexing: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `isIncludedInTopic`<sup>Required</sup> <a name="isIncludedInTopic" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.isIncludedInTopic"></a>

```typescript
public readonly isIncludedInTopic: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `neverAggregateInFilter`<sup>Required</sup> <a name="neverAggregateInFilter" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.neverAggregateInFilter"></a>

```typescript
public readonly neverAggregateInFilter: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `nonAdditive`<sup>Required</sup> <a name="nonAdditive" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.nonAdditive"></a>

```typescript
public readonly nonAdditive: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `notAllowedAggregations`<sup>Required</sup> <a name="notAllowedAggregations" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.notAllowedAggregations"></a>

```typescript
public readonly notAllowedAggregations: string[];
```

- *Type:* string[]

---

##### `timeGranularity`<sup>Required</sup> <a name="timeGranularity" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.timeGranularity"></a>

```typescript
public readonly timeGranularity: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicDataSetsColumns;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns">QuicksightTopicDataSetsColumns</a>

---


### QuicksightTopicDataSetsColumnsSemanticTypeOutputReference <a name="QuicksightTopicDataSetsColumnsSemanticTypeOutputReference" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.resetFalseyCellValue">resetFalseyCellValue</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.resetFalseyCellValueSynonyms">resetFalseyCellValueSynonyms</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.resetSubTypeName">resetSubTypeName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.resetTruthyCellValue">resetTruthyCellValue</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.resetTruthyCellValueSynonyms">resetTruthyCellValueSynonyms</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.resetTypeName">resetTypeName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.resetTypeParameters">resetTypeParameters</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetFalseyCellValue` <a name="resetFalseyCellValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.resetFalseyCellValue"></a>

```typescript
public resetFalseyCellValue(): void
```

##### `resetFalseyCellValueSynonyms` <a name="resetFalseyCellValueSynonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.resetFalseyCellValueSynonyms"></a>

```typescript
public resetFalseyCellValueSynonyms(): void
```

##### `resetSubTypeName` <a name="resetSubTypeName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.resetSubTypeName"></a>

```typescript
public resetSubTypeName(): void
```

##### `resetTruthyCellValue` <a name="resetTruthyCellValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.resetTruthyCellValue"></a>

```typescript
public resetTruthyCellValue(): void
```

##### `resetTruthyCellValueSynonyms` <a name="resetTruthyCellValueSynonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.resetTruthyCellValueSynonyms"></a>

```typescript
public resetTruthyCellValueSynonyms(): void
```

##### `resetTypeName` <a name="resetTypeName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.resetTypeName"></a>

```typescript
public resetTypeName(): void
```

##### `resetTypeParameters` <a name="resetTypeParameters" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.resetTypeParameters"></a>

```typescript
public resetTypeParameters(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.falseyCellValueInput">falseyCellValueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.falseyCellValueSynonymsInput">falseyCellValueSynonymsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.subTypeNameInput">subTypeNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.truthyCellValueInput">truthyCellValueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.truthyCellValueSynonymsInput">truthyCellValueSynonymsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.typeNameInput">typeNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.typeParametersInput">typeParametersInput</a></code> | <code>{[ key: string ]: string}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.falseyCellValue">falseyCellValue</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.falseyCellValueSynonyms">falseyCellValueSynonyms</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.subTypeName">subTypeName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.truthyCellValue">truthyCellValue</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.truthyCellValueSynonyms">truthyCellValueSynonyms</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.typeName">typeName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.typeParameters">typeParameters</a></code> | <code>{[ key: string ]: string}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticType">QuicksightTopicDataSetsColumnsSemanticType</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `falseyCellValueInput`<sup>Optional</sup> <a name="falseyCellValueInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.falseyCellValueInput"></a>

```typescript
public readonly falseyCellValueInput: string;
```

- *Type:* string

---

##### `falseyCellValueSynonymsInput`<sup>Optional</sup> <a name="falseyCellValueSynonymsInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.falseyCellValueSynonymsInput"></a>

```typescript
public readonly falseyCellValueSynonymsInput: string[];
```

- *Type:* string[]

---

##### `subTypeNameInput`<sup>Optional</sup> <a name="subTypeNameInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.subTypeNameInput"></a>

```typescript
public readonly subTypeNameInput: string;
```

- *Type:* string

---

##### `truthyCellValueInput`<sup>Optional</sup> <a name="truthyCellValueInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.truthyCellValueInput"></a>

```typescript
public readonly truthyCellValueInput: string;
```

- *Type:* string

---

##### `truthyCellValueSynonymsInput`<sup>Optional</sup> <a name="truthyCellValueSynonymsInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.truthyCellValueSynonymsInput"></a>

```typescript
public readonly truthyCellValueSynonymsInput: string[];
```

- *Type:* string[]

---

##### `typeNameInput`<sup>Optional</sup> <a name="typeNameInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.typeNameInput"></a>

```typescript
public readonly typeNameInput: string;
```

- *Type:* string

---

##### `typeParametersInput`<sup>Optional</sup> <a name="typeParametersInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.typeParametersInput"></a>

```typescript
public readonly typeParametersInput: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

---

##### `falseyCellValue`<sup>Required</sup> <a name="falseyCellValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.falseyCellValue"></a>

```typescript
public readonly falseyCellValue: string;
```

- *Type:* string

---

##### `falseyCellValueSynonyms`<sup>Required</sup> <a name="falseyCellValueSynonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.falseyCellValueSynonyms"></a>

```typescript
public readonly falseyCellValueSynonyms: string[];
```

- *Type:* string[]

---

##### `subTypeName`<sup>Required</sup> <a name="subTypeName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.subTypeName"></a>

```typescript
public readonly subTypeName: string;
```

- *Type:* string

---

##### `truthyCellValue`<sup>Required</sup> <a name="truthyCellValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.truthyCellValue"></a>

```typescript
public readonly truthyCellValue: string;
```

- *Type:* string

---

##### `truthyCellValueSynonyms`<sup>Required</sup> <a name="truthyCellValueSynonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.truthyCellValueSynonyms"></a>

```typescript
public readonly truthyCellValueSynonyms: string[];
```

- *Type:* string[]

---

##### `typeName`<sup>Required</sup> <a name="typeName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.typeName"></a>

```typescript
public readonly typeName: string;
```

- *Type:* string

---

##### `typeParameters`<sup>Required</sup> <a name="typeParameters" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.typeParameters"></a>

```typescript
public readonly typeParameters: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticTypeOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicDataSetsColumnsSemanticType;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsSemanticType">QuicksightTopicDataSetsColumnsSemanticType</a>

---


### QuicksightTopicDataSetsDataAggregationOutputReference <a name="QuicksightTopicDataSetsDataAggregationOutputReference" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.resetDatasetRowDateGranularity">resetDatasetRowDateGranularity</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.resetDefaultDateColumnName">resetDefaultDateColumnName</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetDatasetRowDateGranularity` <a name="resetDatasetRowDateGranularity" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.resetDatasetRowDateGranularity"></a>

```typescript
public resetDatasetRowDateGranularity(): void
```

##### `resetDefaultDateColumnName` <a name="resetDefaultDateColumnName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.resetDefaultDateColumnName"></a>

```typescript
public resetDefaultDateColumnName(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.property.datasetRowDateGranularityInput">datasetRowDateGranularityInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.property.defaultDateColumnNameInput">defaultDateColumnNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.property.datasetRowDateGranularity">datasetRowDateGranularity</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.property.defaultDateColumnName">defaultDateColumnName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregation">QuicksightTopicDataSetsDataAggregation</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `datasetRowDateGranularityInput`<sup>Optional</sup> <a name="datasetRowDateGranularityInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.property.datasetRowDateGranularityInput"></a>

```typescript
public readonly datasetRowDateGranularityInput: string;
```

- *Type:* string

---

##### `defaultDateColumnNameInput`<sup>Optional</sup> <a name="defaultDateColumnNameInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.property.defaultDateColumnNameInput"></a>

```typescript
public readonly defaultDateColumnNameInput: string;
```

- *Type:* string

---

##### `datasetRowDateGranularity`<sup>Required</sup> <a name="datasetRowDateGranularity" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.property.datasetRowDateGranularity"></a>

```typescript
public readonly datasetRowDateGranularity: string;
```

- *Type:* string

---

##### `defaultDateColumnName`<sup>Required</sup> <a name="defaultDateColumnName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.property.defaultDateColumnName"></a>

```typescript
public readonly defaultDateColumnName: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicDataSetsDataAggregation;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregation">QuicksightTopicDataSetsDataAggregation</a>

---


### QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference <a name="QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.resetValueList">resetValueList</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetValueList` <a name="resetValueList" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.resetValueList"></a>

```typescript
public resetValueList(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.property.valueListInput">valueListInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.property.valueList">valueList</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstant">QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstant</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `valueListInput`<sup>Optional</sup> <a name="valueListInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.property.valueListInput"></a>

```typescript
public readonly valueListInput: string[];
```

- *Type:* string[]

---

##### `valueList`<sup>Required</sup> <a name="valueList" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.property.valueList"></a>

```typescript
public readonly valueList: string[];
```

- *Type:* string[]

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstant;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstant">QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstant</a>

---


### QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference <a name="QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.putCollectiveConstant">putCollectiveConstant</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.resetCollectiveConstant">resetCollectiveConstant</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.resetConstantType">resetConstantType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.resetSingularConstant">resetSingularConstant</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putCollectiveConstant` <a name="putCollectiveConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.putCollectiveConstant"></a>

```typescript
public putCollectiveConstant(value: QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstant): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.putCollectiveConstant.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstant">QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstant</a>

---

##### `resetCollectiveConstant` <a name="resetCollectiveConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.resetCollectiveConstant"></a>

```typescript
public resetCollectiveConstant(): void
```

##### `resetConstantType` <a name="resetConstantType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.resetConstantType"></a>

```typescript
public resetConstantType(): void
```

##### `resetSingularConstant` <a name="resetSingularConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.resetSingularConstant"></a>

```typescript
public resetSingularConstant(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.property.collectiveConstant">collectiveConstant</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference">QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.property.collectiveConstantInput">collectiveConstantInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstant">QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstant</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.property.constantTypeInput">constantTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.property.singularConstantInput">singularConstantInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.property.constantType">constantType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.property.singularConstant">singularConstant</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstant">QuicksightTopicDataSetsFiltersCategoryFilterConstant</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `collectiveConstant`<sup>Required</sup> <a name="collectiveConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.property.collectiveConstant"></a>

```typescript
public readonly collectiveConstant: QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference">QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstantOutputReference</a>

---

##### `collectiveConstantInput`<sup>Optional</sup> <a name="collectiveConstantInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.property.collectiveConstantInput"></a>

```typescript
public readonly collectiveConstantInput: IResolvable | QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstant;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstant">QuicksightTopicDataSetsFiltersCategoryFilterConstantCollectiveConstant</a>

---

##### `constantTypeInput`<sup>Optional</sup> <a name="constantTypeInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.property.constantTypeInput"></a>

```typescript
public readonly constantTypeInput: string;
```

- *Type:* string

---

##### `singularConstantInput`<sup>Optional</sup> <a name="singularConstantInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.property.singularConstantInput"></a>

```typescript
public readonly singularConstantInput: string;
```

- *Type:* string

---

##### `constantType`<sup>Required</sup> <a name="constantType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.property.constantType"></a>

```typescript
public readonly constantType: string;
```

- *Type:* string

---

##### `singularConstant`<sup>Required</sup> <a name="singularConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.property.singularConstant"></a>

```typescript
public readonly singularConstant: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicDataSetsFiltersCategoryFilterConstant;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstant">QuicksightTopicDataSetsFiltersCategoryFilterConstant</a>

---


### QuicksightTopicDataSetsFiltersCategoryFilterOutputReference <a name="QuicksightTopicDataSetsFiltersCategoryFilterOutputReference" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.putConstant">putConstant</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.resetCategoryFilterFunction">resetCategoryFilterFunction</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.resetCategoryFilterType">resetCategoryFilterType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.resetConstant">resetConstant</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.resetInverse">resetInverse</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putConstant` <a name="putConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.putConstant"></a>

```typescript
public putConstant(value: QuicksightTopicDataSetsFiltersCategoryFilterConstant): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.putConstant.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstant">QuicksightTopicDataSetsFiltersCategoryFilterConstant</a>

---

##### `resetCategoryFilterFunction` <a name="resetCategoryFilterFunction" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.resetCategoryFilterFunction"></a>

```typescript
public resetCategoryFilterFunction(): void
```

##### `resetCategoryFilterType` <a name="resetCategoryFilterType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.resetCategoryFilterType"></a>

```typescript
public resetCategoryFilterType(): void
```

##### `resetConstant` <a name="resetConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.resetConstant"></a>

```typescript
public resetConstant(): void
```

##### `resetInverse` <a name="resetInverse" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.resetInverse"></a>

```typescript
public resetInverse(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.property.constant">constant</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference">QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.property.categoryFilterFunctionInput">categoryFilterFunctionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.property.categoryFilterTypeInput">categoryFilterTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.property.constantInput">constantInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstant">QuicksightTopicDataSetsFiltersCategoryFilterConstant</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.property.inverseInput">inverseInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.property.categoryFilterFunction">categoryFilterFunction</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.property.categoryFilterType">categoryFilterType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.property.inverse">inverse</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilter">QuicksightTopicDataSetsFiltersCategoryFilter</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `constant`<sup>Required</sup> <a name="constant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.property.constant"></a>

```typescript
public readonly constant: QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference">QuicksightTopicDataSetsFiltersCategoryFilterConstantOutputReference</a>

---

##### `categoryFilterFunctionInput`<sup>Optional</sup> <a name="categoryFilterFunctionInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.property.categoryFilterFunctionInput"></a>

```typescript
public readonly categoryFilterFunctionInput: string;
```

- *Type:* string

---

##### `categoryFilterTypeInput`<sup>Optional</sup> <a name="categoryFilterTypeInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.property.categoryFilterTypeInput"></a>

```typescript
public readonly categoryFilterTypeInput: string;
```

- *Type:* string

---

##### `constantInput`<sup>Optional</sup> <a name="constantInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.property.constantInput"></a>

```typescript
public readonly constantInput: IResolvable | QuicksightTopicDataSetsFiltersCategoryFilterConstant;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterConstant">QuicksightTopicDataSetsFiltersCategoryFilterConstant</a>

---

##### `inverseInput`<sup>Optional</sup> <a name="inverseInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.property.inverseInput"></a>

```typescript
public readonly inverseInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `categoryFilterFunction`<sup>Required</sup> <a name="categoryFilterFunction" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.property.categoryFilterFunction"></a>

```typescript
public readonly categoryFilterFunction: string;
```

- *Type:* string

---

##### `categoryFilterType`<sup>Required</sup> <a name="categoryFilterType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.property.categoryFilterType"></a>

```typescript
public readonly categoryFilterType: string;
```

- *Type:* string

---

##### `inverse`<sup>Required</sup> <a name="inverse" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.property.inverse"></a>

```typescript
public readonly inverse: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicDataSetsFiltersCategoryFilter;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilter">QuicksightTopicDataSetsFiltersCategoryFilter</a>

---


### QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference <a name="QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.putRangeConstant">putRangeConstant</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.resetConstantType">resetConstantType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.resetRangeConstant">resetRangeConstant</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putRangeConstant` <a name="putRangeConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.putRangeConstant"></a>

```typescript
public putRangeConstant(value: QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstant): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.putRangeConstant.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstant">QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstant</a>

---

##### `resetConstantType` <a name="resetConstantType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.resetConstantType"></a>

```typescript
public resetConstantType(): void
```

##### `resetRangeConstant` <a name="resetRangeConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.resetRangeConstant"></a>

```typescript
public resetRangeConstant(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.property.rangeConstant">rangeConstant</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference">QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.property.constantTypeInput">constantTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.property.rangeConstantInput">rangeConstantInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstant">QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstant</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.property.constantType">constantType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstant">QuicksightTopicDataSetsFiltersDateRangeFilterConstant</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `rangeConstant`<sup>Required</sup> <a name="rangeConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.property.rangeConstant"></a>

```typescript
public readonly rangeConstant: QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference">QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference</a>

---

##### `constantTypeInput`<sup>Optional</sup> <a name="constantTypeInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.property.constantTypeInput"></a>

```typescript
public readonly constantTypeInput: string;
```

- *Type:* string

---

##### `rangeConstantInput`<sup>Optional</sup> <a name="rangeConstantInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.property.rangeConstantInput"></a>

```typescript
public readonly rangeConstantInput: IResolvable | QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstant;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstant">QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstant</a>

---

##### `constantType`<sup>Required</sup> <a name="constantType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.property.constantType"></a>

```typescript
public readonly constantType: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicDataSetsFiltersDateRangeFilterConstant;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstant">QuicksightTopicDataSetsFiltersDateRangeFilterConstant</a>

---


### QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference <a name="QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.resetMaximum">resetMaximum</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.resetMinimum">resetMinimum</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetMaximum` <a name="resetMaximum" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.resetMaximum"></a>

```typescript
public resetMaximum(): void
```

##### `resetMinimum` <a name="resetMinimum" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.resetMinimum"></a>

```typescript
public resetMinimum(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.property.maximumInput">maximumInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.property.minimumInput">minimumInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.property.maximum">maximum</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.property.minimum">minimum</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstant">QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstant</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `maximumInput`<sup>Optional</sup> <a name="maximumInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.property.maximumInput"></a>

```typescript
public readonly maximumInput: string;
```

- *Type:* string

---

##### `minimumInput`<sup>Optional</sup> <a name="minimumInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.property.minimumInput"></a>

```typescript
public readonly minimumInput: string;
```

- *Type:* string

---

##### `maximum`<sup>Required</sup> <a name="maximum" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.property.maximum"></a>

```typescript
public readonly maximum: string;
```

- *Type:* string

---

##### `minimum`<sup>Required</sup> <a name="minimum" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.property.minimum"></a>

```typescript
public readonly minimum: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstantOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstant;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstant">QuicksightTopicDataSetsFiltersDateRangeFilterConstantRangeConstant</a>

---


### QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference <a name="QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.putConstant">putConstant</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.resetConstant">resetConstant</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.resetInclusive">resetInclusive</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putConstant` <a name="putConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.putConstant"></a>

```typescript
public putConstant(value: QuicksightTopicDataSetsFiltersDateRangeFilterConstant): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.putConstant.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstant">QuicksightTopicDataSetsFiltersDateRangeFilterConstant</a>

---

##### `resetConstant` <a name="resetConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.resetConstant"></a>

```typescript
public resetConstant(): void
```

##### `resetInclusive` <a name="resetInclusive" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.resetInclusive"></a>

```typescript
public resetInclusive(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.property.constant">constant</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference">QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.property.constantInput">constantInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstant">QuicksightTopicDataSetsFiltersDateRangeFilterConstant</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.property.inclusiveInput">inclusiveInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.property.inclusive">inclusive</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilter">QuicksightTopicDataSetsFiltersDateRangeFilter</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `constant`<sup>Required</sup> <a name="constant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.property.constant"></a>

```typescript
public readonly constant: QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference">QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference</a>

---

##### `constantInput`<sup>Optional</sup> <a name="constantInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.property.constantInput"></a>

```typescript
public readonly constantInput: IResolvable | QuicksightTopicDataSetsFiltersDateRangeFilterConstant;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstant">QuicksightTopicDataSetsFiltersDateRangeFilterConstant</a>

---

##### `inclusiveInput`<sup>Optional</sup> <a name="inclusiveInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.property.inclusiveInput"></a>

```typescript
public readonly inclusiveInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `inclusive`<sup>Required</sup> <a name="inclusive" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.property.inclusive"></a>

```typescript
public readonly inclusive: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicDataSetsFiltersDateRangeFilter;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilter">QuicksightTopicDataSetsFiltersDateRangeFilter</a>

---


### QuicksightTopicDataSetsFiltersList <a name="QuicksightTopicDataSetsFiltersList" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersList.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicDataSetsFiltersList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersList.get"></a>

```typescript
public get(index: number): QuicksightTopicDataSetsFiltersOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFilters">QuicksightTopicDataSetsFilters</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicDataSetsFilters[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFilters">QuicksightTopicDataSetsFilters</a>[]

---


### QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference <a name="QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.putConstant">putConstant</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.resetAggregation">resetAggregation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.resetConstant">resetConstant</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putConstant` <a name="putConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.putConstant"></a>

```typescript
public putConstant(value: QuicksightTopicDataSetsFiltersNumericEqualityFilterConstant): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.putConstant.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterConstant">QuicksightTopicDataSetsFiltersNumericEqualityFilterConstant</a>

---

##### `resetAggregation` <a name="resetAggregation" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.resetAggregation"></a>

```typescript
public resetAggregation(): void
```

##### `resetConstant` <a name="resetConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.resetConstant"></a>

```typescript
public resetConstant(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.property.constant">constant</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference">QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.property.aggregationInput">aggregationInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.property.constantInput">constantInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterConstant">QuicksightTopicDataSetsFiltersNumericEqualityFilterConstant</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.property.aggregation">aggregation</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilter">QuicksightTopicDataSetsFiltersNumericEqualityFilter</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `constant`<sup>Required</sup> <a name="constant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.property.constant"></a>

```typescript
public readonly constant: QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference">QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference</a>

---

##### `aggregationInput`<sup>Optional</sup> <a name="aggregationInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.property.aggregationInput"></a>

```typescript
public readonly aggregationInput: string;
```

- *Type:* string

---

##### `constantInput`<sup>Optional</sup> <a name="constantInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.property.constantInput"></a>

```typescript
public readonly constantInput: IResolvable | QuicksightTopicDataSetsFiltersNumericEqualityFilterConstant;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterConstant">QuicksightTopicDataSetsFiltersNumericEqualityFilterConstant</a>

---

##### `aggregation`<sup>Required</sup> <a name="aggregation" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.property.aggregation"></a>

```typescript
public readonly aggregation: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicDataSetsFiltersNumericEqualityFilter;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilter">QuicksightTopicDataSetsFiltersNumericEqualityFilter</a>

---


### QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference <a name="QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.putConstant">putConstant</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.resetAggregation">resetAggregation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.resetConstant">resetConstant</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.resetInclusive">resetInclusive</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putConstant` <a name="putConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.putConstant"></a>

```typescript
public putConstant(value: QuicksightTopicDataSetsFiltersNumericRangeFilterConstant): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.putConstant.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterConstant">QuicksightTopicDataSetsFiltersNumericRangeFilterConstant</a>

---

##### `resetAggregation` <a name="resetAggregation" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.resetAggregation"></a>

```typescript
public resetAggregation(): void
```

##### `resetConstant` <a name="resetConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.resetConstant"></a>

```typescript
public resetConstant(): void
```

##### `resetInclusive` <a name="resetInclusive" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.resetInclusive"></a>

```typescript
public resetInclusive(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.property.constant">constant</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference">QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.property.aggregationInput">aggregationInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.property.constantInput">constantInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterConstant">QuicksightTopicDataSetsFiltersNumericRangeFilterConstant</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.property.inclusiveInput">inclusiveInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.property.aggregation">aggregation</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.property.inclusive">inclusive</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilter">QuicksightTopicDataSetsFiltersNumericRangeFilter</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `constant`<sup>Required</sup> <a name="constant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.property.constant"></a>

```typescript
public readonly constant: QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference">QuicksightTopicDataSetsFiltersDateRangeFilterConstantOutputReference</a>

---

##### `aggregationInput`<sup>Optional</sup> <a name="aggregationInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.property.aggregationInput"></a>

```typescript
public readonly aggregationInput: string;
```

- *Type:* string

---

##### `constantInput`<sup>Optional</sup> <a name="constantInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.property.constantInput"></a>

```typescript
public readonly constantInput: IResolvable | QuicksightTopicDataSetsFiltersNumericRangeFilterConstant;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterConstant">QuicksightTopicDataSetsFiltersNumericRangeFilterConstant</a>

---

##### `inclusiveInput`<sup>Optional</sup> <a name="inclusiveInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.property.inclusiveInput"></a>

```typescript
public readonly inclusiveInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `aggregation`<sup>Required</sup> <a name="aggregation" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.property.aggregation"></a>

```typescript
public readonly aggregation: string;
```

- *Type:* string

---

##### `inclusive`<sup>Required</sup> <a name="inclusive" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.property.inclusive"></a>

```typescript
public readonly inclusive: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicDataSetsFiltersNumericRangeFilter;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilter">QuicksightTopicDataSetsFiltersNumericRangeFilter</a>

---


### QuicksightTopicDataSetsFiltersOutputReference <a name="QuicksightTopicDataSetsFiltersOutputReference" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.putCategoryFilter">putCategoryFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.putDateRangeFilter">putDateRangeFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.putNumericEqualityFilter">putNumericEqualityFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.putNumericRangeFilter">putNumericRangeFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.putRelativeDateFilter">putRelativeDateFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.resetCategoryFilter">resetCategoryFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.resetDateRangeFilter">resetDateRangeFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.resetFilterClass">resetFilterClass</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.resetFilterDescription">resetFilterDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.resetFilterName">resetFilterName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.resetFilterSynonyms">resetFilterSynonyms</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.resetFilterType">resetFilterType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.resetNumericEqualityFilter">resetNumericEqualityFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.resetNumericRangeFilter">resetNumericRangeFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.resetOperandFieldName">resetOperandFieldName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.resetRelativeDateFilter">resetRelativeDateFilter</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putCategoryFilter` <a name="putCategoryFilter" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.putCategoryFilter"></a>

```typescript
public putCategoryFilter(value: QuicksightTopicDataSetsFiltersCategoryFilter): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.putCategoryFilter.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilter">QuicksightTopicDataSetsFiltersCategoryFilter</a>

---

##### `putDateRangeFilter` <a name="putDateRangeFilter" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.putDateRangeFilter"></a>

```typescript
public putDateRangeFilter(value: QuicksightTopicDataSetsFiltersDateRangeFilter): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.putDateRangeFilter.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilter">QuicksightTopicDataSetsFiltersDateRangeFilter</a>

---

##### `putNumericEqualityFilter` <a name="putNumericEqualityFilter" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.putNumericEqualityFilter"></a>

```typescript
public putNumericEqualityFilter(value: QuicksightTopicDataSetsFiltersNumericEqualityFilter): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.putNumericEqualityFilter.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilter">QuicksightTopicDataSetsFiltersNumericEqualityFilter</a>

---

##### `putNumericRangeFilter` <a name="putNumericRangeFilter" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.putNumericRangeFilter"></a>

```typescript
public putNumericRangeFilter(value: QuicksightTopicDataSetsFiltersNumericRangeFilter): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.putNumericRangeFilter.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilter">QuicksightTopicDataSetsFiltersNumericRangeFilter</a>

---

##### `putRelativeDateFilter` <a name="putRelativeDateFilter" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.putRelativeDateFilter"></a>

```typescript
public putRelativeDateFilter(value: QuicksightTopicDataSetsFiltersRelativeDateFilter): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.putRelativeDateFilter.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilter">QuicksightTopicDataSetsFiltersRelativeDateFilter</a>

---

##### `resetCategoryFilter` <a name="resetCategoryFilter" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.resetCategoryFilter"></a>

```typescript
public resetCategoryFilter(): void
```

##### `resetDateRangeFilter` <a name="resetDateRangeFilter" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.resetDateRangeFilter"></a>

```typescript
public resetDateRangeFilter(): void
```

##### `resetFilterClass` <a name="resetFilterClass" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.resetFilterClass"></a>

```typescript
public resetFilterClass(): void
```

##### `resetFilterDescription` <a name="resetFilterDescription" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.resetFilterDescription"></a>

```typescript
public resetFilterDescription(): void
```

##### `resetFilterName` <a name="resetFilterName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.resetFilterName"></a>

```typescript
public resetFilterName(): void
```

##### `resetFilterSynonyms` <a name="resetFilterSynonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.resetFilterSynonyms"></a>

```typescript
public resetFilterSynonyms(): void
```

##### `resetFilterType` <a name="resetFilterType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.resetFilterType"></a>

```typescript
public resetFilterType(): void
```

##### `resetNumericEqualityFilter` <a name="resetNumericEqualityFilter" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.resetNumericEqualityFilter"></a>

```typescript
public resetNumericEqualityFilter(): void
```

##### `resetNumericRangeFilter` <a name="resetNumericRangeFilter" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.resetNumericRangeFilter"></a>

```typescript
public resetNumericRangeFilter(): void
```

##### `resetOperandFieldName` <a name="resetOperandFieldName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.resetOperandFieldName"></a>

```typescript
public resetOperandFieldName(): void
```

##### `resetRelativeDateFilter` <a name="resetRelativeDateFilter" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.resetRelativeDateFilter"></a>

```typescript
public resetRelativeDateFilter(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.categoryFilter">categoryFilter</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference">QuicksightTopicDataSetsFiltersCategoryFilterOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.dateRangeFilter">dateRangeFilter</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference">QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.numericEqualityFilter">numericEqualityFilter</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference">QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.numericRangeFilter">numericRangeFilter</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference">QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.relativeDateFilter">relativeDateFilter</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference">QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.categoryFilterInput">categoryFilterInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilter">QuicksightTopicDataSetsFiltersCategoryFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.dateRangeFilterInput">dateRangeFilterInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilter">QuicksightTopicDataSetsFiltersDateRangeFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.filterClassInput">filterClassInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.filterDescriptionInput">filterDescriptionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.filterNameInput">filterNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.filterSynonymsInput">filterSynonymsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.filterTypeInput">filterTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.numericEqualityFilterInput">numericEqualityFilterInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilter">QuicksightTopicDataSetsFiltersNumericEqualityFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.numericRangeFilterInput">numericRangeFilterInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilter">QuicksightTopicDataSetsFiltersNumericRangeFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.operandFieldNameInput">operandFieldNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.relativeDateFilterInput">relativeDateFilterInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilter">QuicksightTopicDataSetsFiltersRelativeDateFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.filterClass">filterClass</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.filterDescription">filterDescription</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.filterName">filterName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.filterSynonyms">filterSynonyms</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.filterType">filterType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.operandFieldName">operandFieldName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFilters">QuicksightTopicDataSetsFilters</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `categoryFilter`<sup>Required</sup> <a name="categoryFilter" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.categoryFilter"></a>

```typescript
public readonly categoryFilter: QuicksightTopicDataSetsFiltersCategoryFilterOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilterOutputReference">QuicksightTopicDataSetsFiltersCategoryFilterOutputReference</a>

---

##### `dateRangeFilter`<sup>Required</sup> <a name="dateRangeFilter" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.dateRangeFilter"></a>

```typescript
public readonly dateRangeFilter: QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference">QuicksightTopicDataSetsFiltersDateRangeFilterOutputReference</a>

---

##### `numericEqualityFilter`<sup>Required</sup> <a name="numericEqualityFilter" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.numericEqualityFilter"></a>

```typescript
public readonly numericEqualityFilter: QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference">QuicksightTopicDataSetsFiltersNumericEqualityFilterOutputReference</a>

---

##### `numericRangeFilter`<sup>Required</sup> <a name="numericRangeFilter" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.numericRangeFilter"></a>

```typescript
public readonly numericRangeFilter: QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference">QuicksightTopicDataSetsFiltersNumericRangeFilterOutputReference</a>

---

##### `relativeDateFilter`<sup>Required</sup> <a name="relativeDateFilter" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.relativeDateFilter"></a>

```typescript
public readonly relativeDateFilter: QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference">QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference</a>

---

##### `categoryFilterInput`<sup>Optional</sup> <a name="categoryFilterInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.categoryFilterInput"></a>

```typescript
public readonly categoryFilterInput: IResolvable | QuicksightTopicDataSetsFiltersCategoryFilter;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersCategoryFilter">QuicksightTopicDataSetsFiltersCategoryFilter</a>

---

##### `dateRangeFilterInput`<sup>Optional</sup> <a name="dateRangeFilterInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.dateRangeFilterInput"></a>

```typescript
public readonly dateRangeFilterInput: IResolvable | QuicksightTopicDataSetsFiltersDateRangeFilter;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersDateRangeFilter">QuicksightTopicDataSetsFiltersDateRangeFilter</a>

---

##### `filterClassInput`<sup>Optional</sup> <a name="filterClassInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.filterClassInput"></a>

```typescript
public readonly filterClassInput: string;
```

- *Type:* string

---

##### `filterDescriptionInput`<sup>Optional</sup> <a name="filterDescriptionInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.filterDescriptionInput"></a>

```typescript
public readonly filterDescriptionInput: string;
```

- *Type:* string

---

##### `filterNameInput`<sup>Optional</sup> <a name="filterNameInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.filterNameInput"></a>

```typescript
public readonly filterNameInput: string;
```

- *Type:* string

---

##### `filterSynonymsInput`<sup>Optional</sup> <a name="filterSynonymsInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.filterSynonymsInput"></a>

```typescript
public readonly filterSynonymsInput: string[];
```

- *Type:* string[]

---

##### `filterTypeInput`<sup>Optional</sup> <a name="filterTypeInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.filterTypeInput"></a>

```typescript
public readonly filterTypeInput: string;
```

- *Type:* string

---

##### `numericEqualityFilterInput`<sup>Optional</sup> <a name="numericEqualityFilterInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.numericEqualityFilterInput"></a>

```typescript
public readonly numericEqualityFilterInput: IResolvable | QuicksightTopicDataSetsFiltersNumericEqualityFilter;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericEqualityFilter">QuicksightTopicDataSetsFiltersNumericEqualityFilter</a>

---

##### `numericRangeFilterInput`<sup>Optional</sup> <a name="numericRangeFilterInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.numericRangeFilterInput"></a>

```typescript
public readonly numericRangeFilterInput: IResolvable | QuicksightTopicDataSetsFiltersNumericRangeFilter;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersNumericRangeFilter">QuicksightTopicDataSetsFiltersNumericRangeFilter</a>

---

##### `operandFieldNameInput`<sup>Optional</sup> <a name="operandFieldNameInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.operandFieldNameInput"></a>

```typescript
public readonly operandFieldNameInput: string;
```

- *Type:* string

---

##### `relativeDateFilterInput`<sup>Optional</sup> <a name="relativeDateFilterInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.relativeDateFilterInput"></a>

```typescript
public readonly relativeDateFilterInput: IResolvable | QuicksightTopicDataSetsFiltersRelativeDateFilter;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilter">QuicksightTopicDataSetsFiltersRelativeDateFilter</a>

---

##### `filterClass`<sup>Required</sup> <a name="filterClass" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.filterClass"></a>

```typescript
public readonly filterClass: string;
```

- *Type:* string

---

##### `filterDescription`<sup>Required</sup> <a name="filterDescription" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.filterDescription"></a>

```typescript
public readonly filterDescription: string;
```

- *Type:* string

---

##### `filterName`<sup>Required</sup> <a name="filterName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.filterName"></a>

```typescript
public readonly filterName: string;
```

- *Type:* string

---

##### `filterSynonyms`<sup>Required</sup> <a name="filterSynonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.filterSynonyms"></a>

```typescript
public readonly filterSynonyms: string[];
```

- *Type:* string[]

---

##### `filterType`<sup>Required</sup> <a name="filterType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.filterType"></a>

```typescript
public readonly filterType: string;
```

- *Type:* string

---

##### `operandFieldName`<sup>Required</sup> <a name="operandFieldName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.operandFieldName"></a>

```typescript
public readonly operandFieldName: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicDataSetsFilters;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFilters">QuicksightTopicDataSetsFilters</a>

---


### QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference <a name="QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.resetConstantType">resetConstantType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.resetSingularConstant">resetSingularConstant</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetConstantType` <a name="resetConstantType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.resetConstantType"></a>

```typescript
public resetConstantType(): void
```

##### `resetSingularConstant` <a name="resetSingularConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.resetSingularConstant"></a>

```typescript
public resetSingularConstant(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.property.constantTypeInput">constantTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.property.singularConstantInput">singularConstantInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.property.constantType">constantType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.property.singularConstant">singularConstant</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstant">QuicksightTopicDataSetsFiltersRelativeDateFilterConstant</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `constantTypeInput`<sup>Optional</sup> <a name="constantTypeInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.property.constantTypeInput"></a>

```typescript
public readonly constantTypeInput: string;
```

- *Type:* string

---

##### `singularConstantInput`<sup>Optional</sup> <a name="singularConstantInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.property.singularConstantInput"></a>

```typescript
public readonly singularConstantInput: string;
```

- *Type:* string

---

##### `constantType`<sup>Required</sup> <a name="constantType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.property.constantType"></a>

```typescript
public readonly constantType: string;
```

- *Type:* string

---

##### `singularConstant`<sup>Required</sup> <a name="singularConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.property.singularConstant"></a>

```typescript
public readonly singularConstant: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicDataSetsFiltersRelativeDateFilterConstant;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstant">QuicksightTopicDataSetsFiltersRelativeDateFilterConstant</a>

---


### QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference <a name="QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.putConstant">putConstant</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.resetConstant">resetConstant</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.resetRelativeDateFilterFunction">resetRelativeDateFilterFunction</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.resetTimeGranularity">resetTimeGranularity</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putConstant` <a name="putConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.putConstant"></a>

```typescript
public putConstant(value: QuicksightTopicDataSetsFiltersRelativeDateFilterConstant): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.putConstant.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstant">QuicksightTopicDataSetsFiltersRelativeDateFilterConstant</a>

---

##### `resetConstant` <a name="resetConstant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.resetConstant"></a>

```typescript
public resetConstant(): void
```

##### `resetRelativeDateFilterFunction` <a name="resetRelativeDateFilterFunction" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.resetRelativeDateFilterFunction"></a>

```typescript
public resetRelativeDateFilterFunction(): void
```

##### `resetTimeGranularity` <a name="resetTimeGranularity" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.resetTimeGranularity"></a>

```typescript
public resetTimeGranularity(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.property.constant">constant</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference">QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.property.constantInput">constantInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstant">QuicksightTopicDataSetsFiltersRelativeDateFilterConstant</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.property.relativeDateFilterFunctionInput">relativeDateFilterFunctionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.property.timeGranularityInput">timeGranularityInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.property.relativeDateFilterFunction">relativeDateFilterFunction</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.property.timeGranularity">timeGranularity</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilter">QuicksightTopicDataSetsFiltersRelativeDateFilter</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `constant`<sup>Required</sup> <a name="constant" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.property.constant"></a>

```typescript
public readonly constant: QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference">QuicksightTopicDataSetsFiltersRelativeDateFilterConstantOutputReference</a>

---

##### `constantInput`<sup>Optional</sup> <a name="constantInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.property.constantInput"></a>

```typescript
public readonly constantInput: IResolvable | QuicksightTopicDataSetsFiltersRelativeDateFilterConstant;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterConstant">QuicksightTopicDataSetsFiltersRelativeDateFilterConstant</a>

---

##### `relativeDateFilterFunctionInput`<sup>Optional</sup> <a name="relativeDateFilterFunctionInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.property.relativeDateFilterFunctionInput"></a>

```typescript
public readonly relativeDateFilterFunctionInput: string;
```

- *Type:* string

---

##### `timeGranularityInput`<sup>Optional</sup> <a name="timeGranularityInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.property.timeGranularityInput"></a>

```typescript
public readonly timeGranularityInput: string;
```

- *Type:* string

---

##### `relativeDateFilterFunction`<sup>Required</sup> <a name="relativeDateFilterFunction" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.property.relativeDateFilterFunction"></a>

```typescript
public readonly relativeDateFilterFunction: string;
```

- *Type:* string

---

##### `timeGranularity`<sup>Required</sup> <a name="timeGranularity" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.property.timeGranularity"></a>

```typescript
public readonly timeGranularity: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilterOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicDataSetsFiltersRelativeDateFilter;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersRelativeDateFilter">QuicksightTopicDataSetsFiltersRelativeDateFilter</a>

---


### QuicksightTopicDataSetsList <a name="QuicksightTopicDataSetsList" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsList.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicDataSetsList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsList.get"></a>

```typescript
public get(index: number): QuicksightTopicDataSetsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSets">QuicksightTopicDataSets</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicDataSets[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSets">QuicksightTopicDataSets</a>[]

---


### QuicksightTopicDataSetsNamedEntitiesDefinitionList <a name="QuicksightTopicDataSetsNamedEntitiesDefinitionList" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionList.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionList.get"></a>

```typescript
public get(index: number): QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinition">QuicksightTopicDataSetsNamedEntitiesDefinition</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicDataSetsNamedEntitiesDefinition[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinition">QuicksightTopicDataSetsNamedEntitiesDefinition</a>[]

---


### QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference <a name="QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.resetAggregation">resetAggregation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.resetAggregationFunctionParameters">resetAggregationFunctionParameters</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetAggregation` <a name="resetAggregation" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.resetAggregation"></a>

```typescript
public resetAggregation(): void
```

##### `resetAggregationFunctionParameters` <a name="resetAggregationFunctionParameters" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.resetAggregationFunctionParameters"></a>

```typescript
public resetAggregationFunctionParameters(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.property.aggregationFunctionParametersInput">aggregationFunctionParametersInput</a></code> | <code>{[ key: string ]: string}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.property.aggregationInput">aggregationInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.property.aggregation">aggregation</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.property.aggregationFunctionParameters">aggregationFunctionParameters</a></code> | <code>{[ key: string ]: string}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetric">QuicksightTopicDataSetsNamedEntitiesDefinitionMetric</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `aggregationFunctionParametersInput`<sup>Optional</sup> <a name="aggregationFunctionParametersInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.property.aggregationFunctionParametersInput"></a>

```typescript
public readonly aggregationFunctionParametersInput: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

---

##### `aggregationInput`<sup>Optional</sup> <a name="aggregationInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.property.aggregationInput"></a>

```typescript
public readonly aggregationInput: string;
```

- *Type:* string

---

##### `aggregation`<sup>Required</sup> <a name="aggregation" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.property.aggregation"></a>

```typescript
public readonly aggregation: string;
```

- *Type:* string

---

##### `aggregationFunctionParameters`<sup>Required</sup> <a name="aggregationFunctionParameters" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.property.aggregationFunctionParameters"></a>

```typescript
public readonly aggregationFunctionParameters: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicDataSetsNamedEntitiesDefinitionMetric;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetric">QuicksightTopicDataSetsNamedEntitiesDefinitionMetric</a>

---


### QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference <a name="QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.putMetric">putMetric</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.resetFieldName">resetFieldName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.resetMetric">resetMetric</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.resetPropertyName">resetPropertyName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.resetPropertyRole">resetPropertyRole</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.resetPropertyUsage">resetPropertyUsage</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putMetric` <a name="putMetric" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.putMetric"></a>

```typescript
public putMetric(value: QuicksightTopicDataSetsNamedEntitiesDefinitionMetric): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.putMetric.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetric">QuicksightTopicDataSetsNamedEntitiesDefinitionMetric</a>

---

##### `resetFieldName` <a name="resetFieldName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.resetFieldName"></a>

```typescript
public resetFieldName(): void
```

##### `resetMetric` <a name="resetMetric" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.resetMetric"></a>

```typescript
public resetMetric(): void
```

##### `resetPropertyName` <a name="resetPropertyName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.resetPropertyName"></a>

```typescript
public resetPropertyName(): void
```

##### `resetPropertyRole` <a name="resetPropertyRole" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.resetPropertyRole"></a>

```typescript
public resetPropertyRole(): void
```

##### `resetPropertyUsage` <a name="resetPropertyUsage" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.resetPropertyUsage"></a>

```typescript
public resetPropertyUsage(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.property.metric">metric</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference">QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.property.fieldNameInput">fieldNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.property.metricInput">metricInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetric">QuicksightTopicDataSetsNamedEntitiesDefinitionMetric</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.property.propertyNameInput">propertyNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.property.propertyRoleInput">propertyRoleInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.property.propertyUsageInput">propertyUsageInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.property.fieldName">fieldName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.property.propertyName">propertyName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.property.propertyRole">propertyRole</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.property.propertyUsage">propertyUsage</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinition">QuicksightTopicDataSetsNamedEntitiesDefinition</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `metric`<sup>Required</sup> <a name="metric" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.property.metric"></a>

```typescript
public readonly metric: QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference">QuicksightTopicDataSetsNamedEntitiesDefinitionMetricOutputReference</a>

---

##### `fieldNameInput`<sup>Optional</sup> <a name="fieldNameInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.property.fieldNameInput"></a>

```typescript
public readonly fieldNameInput: string;
```

- *Type:* string

---

##### `metricInput`<sup>Optional</sup> <a name="metricInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.property.metricInput"></a>

```typescript
public readonly metricInput: IResolvable | QuicksightTopicDataSetsNamedEntitiesDefinitionMetric;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionMetric">QuicksightTopicDataSetsNamedEntitiesDefinitionMetric</a>

---

##### `propertyNameInput`<sup>Optional</sup> <a name="propertyNameInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.property.propertyNameInput"></a>

```typescript
public readonly propertyNameInput: string;
```

- *Type:* string

---

##### `propertyRoleInput`<sup>Optional</sup> <a name="propertyRoleInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.property.propertyRoleInput"></a>

```typescript
public readonly propertyRoleInput: string;
```

- *Type:* string

---

##### `propertyUsageInput`<sup>Optional</sup> <a name="propertyUsageInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.property.propertyUsageInput"></a>

```typescript
public readonly propertyUsageInput: string;
```

- *Type:* string

---

##### `fieldName`<sup>Required</sup> <a name="fieldName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.property.fieldName"></a>

```typescript
public readonly fieldName: string;
```

- *Type:* string

---

##### `propertyName`<sup>Required</sup> <a name="propertyName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.property.propertyName"></a>

```typescript
public readonly propertyName: string;
```

- *Type:* string

---

##### `propertyRole`<sup>Required</sup> <a name="propertyRole" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.property.propertyRole"></a>

```typescript
public readonly propertyRole: string;
```

- *Type:* string

---

##### `propertyUsage`<sup>Required</sup> <a name="propertyUsage" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.property.propertyUsage"></a>

```typescript
public readonly propertyUsage: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicDataSetsNamedEntitiesDefinition;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinition">QuicksightTopicDataSetsNamedEntitiesDefinition</a>

---


### QuicksightTopicDataSetsNamedEntitiesList <a name="QuicksightTopicDataSetsNamedEntitiesList" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesList.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicDataSetsNamedEntitiesList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesList.get"></a>

```typescript
public get(index: number): QuicksightTopicDataSetsNamedEntitiesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntities">QuicksightTopicDataSetsNamedEntities</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicDataSetsNamedEntities[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntities">QuicksightTopicDataSetsNamedEntities</a>[]

---


### QuicksightTopicDataSetsNamedEntitiesOutputReference <a name="QuicksightTopicDataSetsNamedEntitiesOutputReference" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.putDefinition">putDefinition</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.putSemanticEntityType">putSemanticEntityType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.resetDefinition">resetDefinition</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.resetEntityDescription">resetEntityDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.resetEntityName">resetEntityName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.resetEntitySynonyms">resetEntitySynonyms</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.resetSemanticEntityType">resetSemanticEntityType</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putDefinition` <a name="putDefinition" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.putDefinition"></a>

```typescript
public putDefinition(value: IResolvable | QuicksightTopicDataSetsNamedEntitiesDefinition[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.putDefinition.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinition">QuicksightTopicDataSetsNamedEntitiesDefinition</a>[]

---

##### `putSemanticEntityType` <a name="putSemanticEntityType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.putSemanticEntityType"></a>

```typescript
public putSemanticEntityType(value: QuicksightTopicDataSetsNamedEntitiesSemanticEntityType): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.putSemanticEntityType.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityType">QuicksightTopicDataSetsNamedEntitiesSemanticEntityType</a>

---

##### `resetDefinition` <a name="resetDefinition" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.resetDefinition"></a>

```typescript
public resetDefinition(): void
```

##### `resetEntityDescription` <a name="resetEntityDescription" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.resetEntityDescription"></a>

```typescript
public resetEntityDescription(): void
```

##### `resetEntityName` <a name="resetEntityName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.resetEntityName"></a>

```typescript
public resetEntityName(): void
```

##### `resetEntitySynonyms` <a name="resetEntitySynonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.resetEntitySynonyms"></a>

```typescript
public resetEntitySynonyms(): void
```

##### `resetSemanticEntityType` <a name="resetSemanticEntityType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.resetSemanticEntityType"></a>

```typescript
public resetSemanticEntityType(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.property.definition">definition</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionList">QuicksightTopicDataSetsNamedEntitiesDefinitionList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.property.semanticEntityType">semanticEntityType</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference">QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.property.definitionInput">definitionInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinition">QuicksightTopicDataSetsNamedEntitiesDefinition</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.property.entityDescriptionInput">entityDescriptionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.property.entityNameInput">entityNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.property.entitySynonymsInput">entitySynonymsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.property.semanticEntityTypeInput">semanticEntityTypeInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityType">QuicksightTopicDataSetsNamedEntitiesSemanticEntityType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.property.entityDescription">entityDescription</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.property.entityName">entityName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.property.entitySynonyms">entitySynonyms</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntities">QuicksightTopicDataSetsNamedEntities</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `definition`<sup>Required</sup> <a name="definition" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.property.definition"></a>

```typescript
public readonly definition: QuicksightTopicDataSetsNamedEntitiesDefinitionList;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinitionList">QuicksightTopicDataSetsNamedEntitiesDefinitionList</a>

---

##### `semanticEntityType`<sup>Required</sup> <a name="semanticEntityType" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.property.semanticEntityType"></a>

```typescript
public readonly semanticEntityType: QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference">QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference</a>

---

##### `definitionInput`<sup>Optional</sup> <a name="definitionInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.property.definitionInput"></a>

```typescript
public readonly definitionInput: IResolvable | QuicksightTopicDataSetsNamedEntitiesDefinition[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesDefinition">QuicksightTopicDataSetsNamedEntitiesDefinition</a>[]

---

##### `entityDescriptionInput`<sup>Optional</sup> <a name="entityDescriptionInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.property.entityDescriptionInput"></a>

```typescript
public readonly entityDescriptionInput: string;
```

- *Type:* string

---

##### `entityNameInput`<sup>Optional</sup> <a name="entityNameInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.property.entityNameInput"></a>

```typescript
public readonly entityNameInput: string;
```

- *Type:* string

---

##### `entitySynonymsInput`<sup>Optional</sup> <a name="entitySynonymsInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.property.entitySynonymsInput"></a>

```typescript
public readonly entitySynonymsInput: string[];
```

- *Type:* string[]

---

##### `semanticEntityTypeInput`<sup>Optional</sup> <a name="semanticEntityTypeInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.property.semanticEntityTypeInput"></a>

```typescript
public readonly semanticEntityTypeInput: IResolvable | QuicksightTopicDataSetsNamedEntitiesSemanticEntityType;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityType">QuicksightTopicDataSetsNamedEntitiesSemanticEntityType</a>

---

##### `entityDescription`<sup>Required</sup> <a name="entityDescription" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.property.entityDescription"></a>

```typescript
public readonly entityDescription: string;
```

- *Type:* string

---

##### `entityName`<sup>Required</sup> <a name="entityName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.property.entityName"></a>

```typescript
public readonly entityName: string;
```

- *Type:* string

---

##### `entitySynonyms`<sup>Required</sup> <a name="entitySynonyms" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.property.entitySynonyms"></a>

```typescript
public readonly entitySynonyms: string[];
```

- *Type:* string[]

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicDataSetsNamedEntities;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntities">QuicksightTopicDataSetsNamedEntities</a>

---


### QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference <a name="QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.resetSubTypeName">resetSubTypeName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.resetTypeName">resetTypeName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.resetTypeParameters">resetTypeParameters</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetSubTypeName` <a name="resetSubTypeName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.resetSubTypeName"></a>

```typescript
public resetSubTypeName(): void
```

##### `resetTypeName` <a name="resetTypeName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.resetTypeName"></a>

```typescript
public resetTypeName(): void
```

##### `resetTypeParameters` <a name="resetTypeParameters" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.resetTypeParameters"></a>

```typescript
public resetTypeParameters(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.property.subTypeNameInput">subTypeNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.property.typeNameInput">typeNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.property.typeParametersInput">typeParametersInput</a></code> | <code>{[ key: string ]: string}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.property.subTypeName">subTypeName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.property.typeName">typeName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.property.typeParameters">typeParameters</a></code> | <code>{[ key: string ]: string}</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityType">QuicksightTopicDataSetsNamedEntitiesSemanticEntityType</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `subTypeNameInput`<sup>Optional</sup> <a name="subTypeNameInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.property.subTypeNameInput"></a>

```typescript
public readonly subTypeNameInput: string;
```

- *Type:* string

---

##### `typeNameInput`<sup>Optional</sup> <a name="typeNameInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.property.typeNameInput"></a>

```typescript
public readonly typeNameInput: string;
```

- *Type:* string

---

##### `typeParametersInput`<sup>Optional</sup> <a name="typeParametersInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.property.typeParametersInput"></a>

```typescript
public readonly typeParametersInput: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

---

##### `subTypeName`<sup>Required</sup> <a name="subTypeName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.property.subTypeName"></a>

```typescript
public readonly subTypeName: string;
```

- *Type:* string

---

##### `typeName`<sup>Required</sup> <a name="typeName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.property.typeName"></a>

```typescript
public readonly typeName: string;
```

- *Type:* string

---

##### `typeParameters`<sup>Required</sup> <a name="typeParameters" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.property.typeParameters"></a>

```typescript
public readonly typeParameters: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityTypeOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicDataSetsNamedEntitiesSemanticEntityType;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesSemanticEntityType">QuicksightTopicDataSetsNamedEntitiesSemanticEntityType</a>

---


### QuicksightTopicDataSetsOutputReference <a name="QuicksightTopicDataSetsOutputReference" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicDataSetsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.putCalculatedFields">putCalculatedFields</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.putColumns">putColumns</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.putDataAggregation">putDataAggregation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.putFilters">putFilters</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.putNamedEntities">putNamedEntities</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.resetCalculatedFields">resetCalculatedFields</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.resetColumns">resetColumns</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.resetDataAggregation">resetDataAggregation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.resetDatasetArn">resetDatasetArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.resetDatasetDescription">resetDatasetDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.resetDatasetName">resetDatasetName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.resetFilters">resetFilters</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.resetNamedEntities">resetNamedEntities</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putCalculatedFields` <a name="putCalculatedFields" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.putCalculatedFields"></a>

```typescript
public putCalculatedFields(value: IResolvable | QuicksightTopicDataSetsCalculatedFields[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.putCalculatedFields.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields">QuicksightTopicDataSetsCalculatedFields</a>[]

---

##### `putColumns` <a name="putColumns" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.putColumns"></a>

```typescript
public putColumns(value: IResolvable | QuicksightTopicDataSetsColumns[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.putColumns.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns">QuicksightTopicDataSetsColumns</a>[]

---

##### `putDataAggregation` <a name="putDataAggregation" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.putDataAggregation"></a>

```typescript
public putDataAggregation(value: QuicksightTopicDataSetsDataAggregation): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.putDataAggregation.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregation">QuicksightTopicDataSetsDataAggregation</a>

---

##### `putFilters` <a name="putFilters" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.putFilters"></a>

```typescript
public putFilters(value: IResolvable | QuicksightTopicDataSetsFilters[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.putFilters.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFilters">QuicksightTopicDataSetsFilters</a>[]

---

##### `putNamedEntities` <a name="putNamedEntities" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.putNamedEntities"></a>

```typescript
public putNamedEntities(value: IResolvable | QuicksightTopicDataSetsNamedEntities[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.putNamedEntities.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntities">QuicksightTopicDataSetsNamedEntities</a>[]

---

##### `resetCalculatedFields` <a name="resetCalculatedFields" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.resetCalculatedFields"></a>

```typescript
public resetCalculatedFields(): void
```

##### `resetColumns` <a name="resetColumns" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.resetColumns"></a>

```typescript
public resetColumns(): void
```

##### `resetDataAggregation` <a name="resetDataAggregation" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.resetDataAggregation"></a>

```typescript
public resetDataAggregation(): void
```

##### `resetDatasetArn` <a name="resetDatasetArn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.resetDatasetArn"></a>

```typescript
public resetDatasetArn(): void
```

##### `resetDatasetDescription` <a name="resetDatasetDescription" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.resetDatasetDescription"></a>

```typescript
public resetDatasetDescription(): void
```

##### `resetDatasetName` <a name="resetDatasetName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.resetDatasetName"></a>

```typescript
public resetDatasetName(): void
```

##### `resetFilters` <a name="resetFilters" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.resetFilters"></a>

```typescript
public resetFilters(): void
```

##### `resetNamedEntities` <a name="resetNamedEntities" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.resetNamedEntities"></a>

```typescript
public resetNamedEntities(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.calculatedFields">calculatedFields</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsList">QuicksightTopicDataSetsCalculatedFieldsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.columns">columns</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsList">QuicksightTopicDataSetsColumnsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.dataAggregation">dataAggregation</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference">QuicksightTopicDataSetsDataAggregationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.filters">filters</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersList">QuicksightTopicDataSetsFiltersList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.namedEntities">namedEntities</a></code> | <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesList">QuicksightTopicDataSetsNamedEntitiesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.calculatedFieldsInput">calculatedFieldsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields">QuicksightTopicDataSetsCalculatedFields</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.columnsInput">columnsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns">QuicksightTopicDataSetsColumns</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.dataAggregationInput">dataAggregationInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregation">QuicksightTopicDataSetsDataAggregation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.datasetArnInput">datasetArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.datasetDescriptionInput">datasetDescriptionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.datasetNameInput">datasetNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.filtersInput">filtersInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFilters">QuicksightTopicDataSetsFilters</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.namedEntitiesInput">namedEntitiesInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntities">QuicksightTopicDataSetsNamedEntities</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.datasetArn">datasetArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.datasetDescription">datasetDescription</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.datasetName">datasetName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSets">QuicksightTopicDataSets</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `calculatedFields`<sup>Required</sup> <a name="calculatedFields" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.calculatedFields"></a>

```typescript
public readonly calculatedFields: QuicksightTopicDataSetsCalculatedFieldsList;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFieldsList">QuicksightTopicDataSetsCalculatedFieldsList</a>

---

##### `columns`<sup>Required</sup> <a name="columns" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.columns"></a>

```typescript
public readonly columns: QuicksightTopicDataSetsColumnsList;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumnsList">QuicksightTopicDataSetsColumnsList</a>

---

##### `dataAggregation`<sup>Required</sup> <a name="dataAggregation" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.dataAggregation"></a>

```typescript
public readonly dataAggregation: QuicksightTopicDataSetsDataAggregationOutputReference;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregationOutputReference">QuicksightTopicDataSetsDataAggregationOutputReference</a>

---

##### `filters`<sup>Required</sup> <a name="filters" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.filters"></a>

```typescript
public readonly filters: QuicksightTopicDataSetsFiltersList;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFiltersList">QuicksightTopicDataSetsFiltersList</a>

---

##### `namedEntities`<sup>Required</sup> <a name="namedEntities" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.namedEntities"></a>

```typescript
public readonly namedEntities: QuicksightTopicDataSetsNamedEntitiesList;
```

- *Type:* <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntitiesList">QuicksightTopicDataSetsNamedEntitiesList</a>

---

##### `calculatedFieldsInput`<sup>Optional</sup> <a name="calculatedFieldsInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.calculatedFieldsInput"></a>

```typescript
public readonly calculatedFieldsInput: IResolvable | QuicksightTopicDataSetsCalculatedFields[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsCalculatedFields">QuicksightTopicDataSetsCalculatedFields</a>[]

---

##### `columnsInput`<sup>Optional</sup> <a name="columnsInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.columnsInput"></a>

```typescript
public readonly columnsInput: IResolvable | QuicksightTopicDataSetsColumns[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsColumns">QuicksightTopicDataSetsColumns</a>[]

---

##### `dataAggregationInput`<sup>Optional</sup> <a name="dataAggregationInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.dataAggregationInput"></a>

```typescript
public readonly dataAggregationInput: IResolvable | QuicksightTopicDataSetsDataAggregation;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsDataAggregation">QuicksightTopicDataSetsDataAggregation</a>

---

##### `datasetArnInput`<sup>Optional</sup> <a name="datasetArnInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.datasetArnInput"></a>

```typescript
public readonly datasetArnInput: string;
```

- *Type:* string

---

##### `datasetDescriptionInput`<sup>Optional</sup> <a name="datasetDescriptionInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.datasetDescriptionInput"></a>

```typescript
public readonly datasetDescriptionInput: string;
```

- *Type:* string

---

##### `datasetNameInput`<sup>Optional</sup> <a name="datasetNameInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.datasetNameInput"></a>

```typescript
public readonly datasetNameInput: string;
```

- *Type:* string

---

##### `filtersInput`<sup>Optional</sup> <a name="filtersInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.filtersInput"></a>

```typescript
public readonly filtersInput: IResolvable | QuicksightTopicDataSetsFilters[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsFilters">QuicksightTopicDataSetsFilters</a>[]

---

##### `namedEntitiesInput`<sup>Optional</sup> <a name="namedEntitiesInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.namedEntitiesInput"></a>

```typescript
public readonly namedEntitiesInput: IResolvable | QuicksightTopicDataSetsNamedEntities[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsNamedEntities">QuicksightTopicDataSetsNamedEntities</a>[]

---

##### `datasetArn`<sup>Required</sup> <a name="datasetArn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.datasetArn"></a>

```typescript
public readonly datasetArn: string;
```

- *Type:* string

---

##### `datasetDescription`<sup>Required</sup> <a name="datasetDescription" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.datasetDescription"></a>

```typescript
public readonly datasetDescription: string;
```

- *Type:* string

---

##### `datasetName`<sup>Required</sup> <a name="datasetName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.datasetName"></a>

```typescript
public readonly datasetName: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSetsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicDataSets;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicDataSets">QuicksightTopicDataSets</a>

---


### QuicksightTopicTagsList <a name="QuicksightTopicTagsList" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsList.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicTagsList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsList.get"></a>

```typescript
public get(index: number): QuicksightTopicTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTags">QuicksightTopicTags</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicTags[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTags">QuicksightTopicTags</a>[]

---


### QuicksightTopicTagsOutputReference <a name="QuicksightTopicTagsOutputReference" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.Initializer"></a>

```typescript
import { quicksightTopic } from '@cdktn/provider-awscc'

new quicksightTopic.QuicksightTopicTagsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.resetKey">resetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.resetValue">resetValue</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetKey` <a name="resetKey" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.resetKey"></a>

```typescript
public resetKey(): void
```

##### `resetValue` <a name="resetValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.resetValue"></a>

```typescript
public resetValue(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.property.keyInput">keyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.property.valueInput">valueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.property.key">key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.property.value">value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTags">QuicksightTopicTags</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.property.keyInput"></a>

```typescript
public readonly keyInput: string;
```

- *Type:* string

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.property.valueInput"></a>

```typescript
public readonly valueInput: string;
```

- *Type:* string

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTagsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | QuicksightTopicTags;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-awscc.quicksightTopic.QuicksightTopicTags">QuicksightTopicTags</a>

---



